import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface StepByStepProps {
  results: {
    bestPath: number[];
    bestFitness: number;
    history: number[];
  };
}

const StepByStep: React.FC<StepByStepProps> = ({ results }) => {
  // For simplicity, show the best path
  return (
    <Card>
      <CardHeader>
        <CardTitle>Пошаговый режим</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold">Лучший путь</h3>
            <p>{results.bestPath.join(' -> ')}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Длина пути</h3>
            <p>{results.bestFitness}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Хромосомы (упрощено)</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Хромосома</TableHead>
                  <TableHead>Fitness</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>{results.bestPath.join(' ')}</TableCell>
                  <TableCell>{results.bestFitness}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StepByStep;