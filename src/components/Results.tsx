import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ResultsProps {
  results: {
    bestPath: number[];
    bestFitness: number;
    history: number[];
  };
}

const Results: React.FC<ResultsProps> = ({ results }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Результаты</CardTitle>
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
            <h3 className="text-lg font-semibold">История fitness</h3>
            <div className="h-64 bg-gray-100 p-4 rounded">
              {/* Simple chart placeholder */}
              <p>График: {results.history.slice(-10).join(', ')}...</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Results;