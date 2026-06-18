// Genetic Algorithm for Shortest Path in Network

export interface Network {
  nodes: number;
  matrix: number[][];
}

export type Chromosome = number[];

export interface GAConfig {
  populationSize: number;
  generations: number;
  crossoverRate: number;
  mutationRate: number;
  tournamentSize: number;
  chromosomeLength: number; // N-2
}

export class GeneticAlgorithm {
  private network: Network;
  private config: GAConfig;
  private start: number;
  private end: number;

  constructor(network: Network, config: GAConfig, start: number, end: number) {
    this.network = network;
    this.config = config;
    this.start = start;
    this.end = end;
  }

  // Generate initial population
  generatePopulation(): Chromosome[] {
    const population: Chromosome[] = [];
    for (let i = 0; i < this.config.populationSize; i++) {
      population.push(this.generateChromosome());
    }
    return population;
  }

  private generateChromosome(): Chromosome {
    const chromosome: number[] = [];
    const used = new Set([this.start, this.end]);
    
    // Generate intermediate nodes
    const available = Array.from({length: this.network.nodes}, (_, i) => i)
      .filter(n => n !== this.start && n !== this.end);
    
    for (let i = 0; i < this.config.chromosomeLength; i++) {
      const candidates = available.filter(n => !used.has(n));
      if (candidates.length === 0) break;
      const gene = candidates[Math.floor(Math.random() * candidates.length)];
      chromosome.push(gene);
      used.add(gene);
    }
    
    return chromosome;
  }

  // Calculate fitness (lower is better)
  fitness(chromosome: Chromosome): number {
    const path = [this.start, ...chromosome, this.end];
    let total = 0;
    
    for (let i = 0; i < path.length - 1; i++) {
      const weight = this.network.matrix[path[i]][path[i+1]];
      if (weight === Infinity || weight === 0) return Infinity; // invalid path
      total += weight;
    }
    
    return total;
  }

  // Selection: tournament
  select(population: Chromosome[]): Chromosome {
    const tournament: Chromosome[] = [];
    for (let i = 0; i < this.config.tournamentSize; i++) {
      tournament.push(population[Math.floor(Math.random() * population.length)]);
    }
    return tournament.reduce((best, current) => 
      this.fitness(best) < this.fitness(current) ? best : current
    );
  }

  // Crossover: single point
  crossover(parent1: Chromosome, parent2: Chromosome): [Chromosome, Chromosome] {
    if (Math.random() > this.config.crossoverRate) return [parent1.slice(), parent2.slice()];
    
    const point = Math.floor(Math.random() * Math.min(parent1.length, parent2.length));
    const child1 = [...parent1.slice(0, point), ...parent2.slice(point)];
    const child2 = [...parent2.slice(0, point), ...parent1.slice(point)];
    
    return [this.repair(child1), this.repair(child2)];
  }

  // Repair chromosome to avoid duplicates
  private repair(chromosome: Chromosome): Chromosome {
    const used = new Set();
    const repaired: number[] = [];
    
    for (const gene of chromosome) {
      if (!used.has(gene)) {
        repaired.push(gene);
        used.add(gene);
      }
    }
    
    return repaired;
  }

  // Mutation: swap two genes
  mutate(chromosome: Chromosome): Chromosome {
    if (Math.random() > this.config.mutationRate) return chromosome.slice();
    
    const mut = chromosome.slice();
    if (mut.length < 2) return mut;
    
    const i = Math.floor(Math.random() * mut.length);
    let j = Math.floor(Math.random() * mut.length);
    while (j === i) j = Math.floor(Math.random() * mut.length);
    
    [mut[i], mut[j]] = [mut[j], mut[i]];
    return mut;
  }

  // Run one generation
  evolve(population: Chromosome[]): Chromosome[] {
    const newPopulation: Chromosome[] = [];
    
    while (newPopulation.length < this.config.populationSize) {
      const parent1 = this.select(population);
      const parent2 = this.select(population);
      const [child1, child2] = this.crossover(parent1, parent2);
      newPopulation.push(this.mutate(child1));
      if (newPopulation.length < this.config.populationSize) {
        newPopulation.push(this.mutate(child2));
      }
    }
    
    return newPopulation;
  }

  // Run full GA
  run(): { bestPath: Chromosome; bestFitness: number; history: number[] } {
    let population = this.generatePopulation();
    let bestFitness = Infinity;
    let bestPath: Chromosome = [];
    const history: number[] = [];
    
    for (let gen = 0; gen < this.config.generations; gen++) {
      population = this.evolve(population);
      
      const currentBest = population.reduce((best, current) => 
        this.fitness(best) < this.fitness(current) ? best : current
      );
      const currentFitness = this.fitness(currentBest);
      
      if (currentFitness < bestFitness) {
        bestFitness = currentFitness;
        bestPath = currentBest;
      }
      
      history.push(bestFitness);
    }
    
    return { bestPath, bestFitness, history };
  }
}