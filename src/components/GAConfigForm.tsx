import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { GAConfig } from '../ga';

interface GAConfigFormProps {
  config: GAConfig;
  setConfig: (config: GAConfig) => void;
}

const GAConfigForm: React.FC<GAConfigFormProps> = ({ config, setConfig }) => {
  const updateConfig = (key: keyof GAConfig, value: number) => {
    setConfig({ ...config, [key]: value });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Настройки ГА</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="populationSize">Размер популяции</Label>
          <Input
            id="populationSize"
            type="number"
            value={config.populationSize}
            onChange={(e) => updateConfig('populationSize', parseInt(e.target.value) || 50)}
            min="10"
          />
        </div>
        <div>
          <Label htmlFor="generations">Количество поколений</Label>
          <Input
            id="generations"
            type="number"
            value={config.generations}
            onChange={(e) => updateConfig('generations', parseInt(e.target.value) || 100)}
            min="1"
          />
        </div>
        <div>
          <Label htmlFor="crossoverRate">Вероятность кроссовера (0-1)</Label>
          <Input
            id="crossoverRate"
            type="number"
            step="0.1"
            value={config.crossoverRate}
            onChange={(e) => updateConfig('crossoverRate', parseFloat(e.target.value) || 0.8)}
            min="0"
            max="1"
          />
        </div>
        <div>
          <Label htmlFor="mutationRate">Вероятность мутации (0-1)</Label>
          <Input
            id="mutationRate"
            type="number"
            step="0.01"
            value={config.mutationRate}
            onChange={(e) => updateConfig('mutationRate', parseFloat(e.target.value) || 0.1)}
            min="0"
            max="1"
          />
        </div>
        <div>
          <Label htmlFor="tournamentSize">Размер турнира</Label>
          <Input
            id="tournamentSize"
            type="number"
            value={config.tournamentSize}
            onChange={(e) => updateConfig('tournamentSize', parseInt(e.target.value) || 5)}
            min="2"
          />
        </div>
        <div>
          <Label htmlFor="chromosomeLength">Длина хромосомы (N-2)</Label>
          <Input
            id="chromosomeLength"
            type="number"
            value={config.chromosomeLength}
            onChange={(e) => updateConfig('chromosomeLength', parseInt(e.target.value) || 3)}
            min="0"
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default GAConfigForm;