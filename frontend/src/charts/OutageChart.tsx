import { useEffect, useState } from 'react';
import ReactEcharts from 'echarts-for-react';
import { registerTheme, convertThemeName } from '@siemens/ix-echarts';
import { themeSwitcher } from '@siemens/ix';
import * as echarts from 'echarts/core';
import axios from 'axios';

registerTheme(echarts);

type Reading = { id:number; sensor:number; timestamp:string; value:number };

export default function OutageChart() {
  const [theme, setTheme] = useState(convertThemeName(themeSwitcher.getCurrentTheme()));
  const [data, setData] = useState<Reading[]>([]);

  useEffect(() => {
    themeSwitcher.themeChanged.on((t:string)=> setTheme(convertThemeName(t)));
    axios.get<Reading[]>('/api/readings/?limit=50').then(r => setData(r.data));
  }, []);

  const counts = data.reduce<Record<string, number>>((acc, r) => {
    acc[`TRU_${r.sensor}`] = (acc[`TRU_${r.sensor}`] || 0) + 1;
    return acc;
  }, {});
  const labels = Object.keys(counts);
  const values = Object.values(counts);

  const options: echarts.EChartsOption = {
    title: { text: 'TRUs with abnormal behaviour', left: 0 },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: { type: 'category', data: labels },
    yAxis: { type: 'value' },
    series: [
      {
        type: 'bar',
        data: values,
      },
    ],
  };

  return (
    <ReactEcharts style={{ height: '32rem' }} option={options} theme={theme} />
  );
}
