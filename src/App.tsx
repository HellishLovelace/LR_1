import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import NetworkInput from './components/NetworkInput';
import GAConfigForm from './components/GAConfigForm';
import Results from './components/Results';
import StepByStep from './components/StepByStep';
import About from './components/About';
import type { Network, GAConfig } from './ga';
import { GeneticAlgorithm } from './ga';

function App() {
  const [network, setNetwork] = useState<Network>({ nodes: 5, matrix: [] });
  const [config, setConfig] = useState<GAConfig>({
    populationSize: 50,
    generations: 100,
    crossoverRate: 0.8,
    mutationRate: 0.1,
    tournamentSize: 5,
    chromosomeLength: 3
  });
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(4);
  const [results, setResults] = useState<any>(null);
  const [stepMode, setStepMode] = useState(false);

  const runGA = () => {
    const ga = new GeneticAlgorithm(network, config, start, end);
    const result = ga.run();
    setResults(result);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Генетический алгоритм для поиска кратчайшего пути</h1>
      
      <Tabs defaultValue="setup" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="setup">Настройка</TabsTrigger>
          <TabsTrigger value="run">Запуск</TabsTrigger>
          <TabsTrigger value="results">Результаты</TabsTrigger>
          <TabsTrigger value="about">О программе</TabsTrigger>
        </TabsList>
        
        <TabsContent value="setup">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <NetworkInput network={network} setNetwork={setNetwork} setConfig={setConfig} start={start} setStart={setStart} end={end} setEnd={setEnd} />
            <GAConfigForm config={config} setConfig={setConfig} />
          </div>
        </TabsContent>
        
        <TabsContent value="run">
          <Card>
            <CardHeader>
              <CardTitle>Запуск алгоритма</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="mode" checked={!stepMode} onChange={() => setStepMode(false)} />
                    <span>Циклический режим</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="mode" checked={stepMode} onChange={() => setStepMode(true)} />
                    <span>Пошаговый режим</span>
                  </label>
                </div>
                <Button onClick={runGA}>Запустить ГА</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="results">
          {results ? (
            stepMode ? <StepByStep results={results} /> : <Results results={results} />
          ) : (
            <p>Запустите алгоритм для просмотра результатов</p>
          )}
        </TabsContent>
        
        <TabsContent value="about">
          <About />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default App;