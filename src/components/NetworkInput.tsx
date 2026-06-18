import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { Network, GAConfig } from '../ga';

interface NetworkInputProps {
  network: Network;
  setNetwork: (network: Network) => void;
  setConfig: (updater: (prev: GAConfig) => GAConfig) => void;
  start: number;
  setStart: (start: number) => void;
  end: number;
  setEnd: (end: number) => void;
}

const NetworkInput: React.FC<NetworkInputProps> = ({ network, setNetwork, setConfig, start, setStart, end, setEnd }) => {
  const handleNodesChange = (value: string) => {
    const nodes = parseInt(value) || 5;
    const matrix = Array(nodes).fill(0).map(() => Array(nodes).fill(Infinity));
    for (let i = 0; i < nodes; i++) matrix[i][i] = 0;
    setNetwork({ nodes, matrix });
    setConfig(prev => ({ ...prev, chromosomeLength: Math.max(0, nodes - 2) }));
  };

  const handleMatrixChange = (value: string) => {
    const rows = value.trim().split('\n');
    const matrix = rows.map(row => row.split(/\s+/).map(v => {
      if (v === '∞' || v === 'inf') return Infinity;
      return parseFloat(v) || 0;
    }));
    setNetwork({ ...network, matrix });
  };

  const matrixText = network.matrix.map(row => row.map(v => v === Infinity ? '∞' : v).join(' ')).join('\n');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Топология сети</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="nodes">Количество узлов</Label>
          <Input
            id="nodes"
            type="number"
            value={network.nodes}
            onChange={(e) => handleNodesChange(e.target.value)}
            min="2"
          />
        </div>
        <div>
          <Label htmlFor="matrix">Матрица смежности (разделитель - пробел, ∞ для отсутствия связи)</Label>
          <Textarea
            id="matrix"
            value={matrixText}
            onChange={(e) => handleMatrixChange(e.target.value)}
            rows={network.nodes}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="start">Отправитель</Label>
            <Input
              id="start"
              type="number"
              value={start}
              onChange={(e) => setStart(parseInt(e.target.value) || 0)}
              min="0"
              max={network.nodes - 1}
            />
          </div>
          <div>
            <Label htmlFor="end">Получатель</Label>
            <Input
              id="end"
              type="number"
              value={end}
              onChange={(e) => setEnd(parseInt(e.target.value) || 0)}
              min="0"
              max={network.nodes - 1}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NetworkInput;