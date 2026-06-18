import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const About: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>О программе</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p><strong>Автор:</strong> [Ваше ФИО]</p>
          <p><strong>Email:</strong> [ваш email]</p>
          <p><strong>Курс:</strong> [название курса]</p>
          <p><strong>Год разработки:</strong> 2026</p>
          <p>
            Эта программа реализует генетический алгоритм для поиска кратчайшего пути в компьютерной сети.
            Разработана в рамках лабораторной работы по оптимизационным методам.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default About;