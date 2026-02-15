"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { skills } from "@/lib/data";

const chartConfig = {
  proficiency: {
    label: "Proficiency",
  },
};

const Skills = () => {
  return (
    <section id="skills" className="bg-secondary/50">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-primary">Technical Skills</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            My proficiency in various technologies and concepts.
          </p>
        </div>
        <div className="h-[400px] w-full">
          <ChartContainer config={chartConfig} className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={skills}
                layout="vertical"
                margin={{ left: 20, right: 20 }}
              >
                <XAxis type="number" hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: 'hsl(var(--foreground))', fontSize: 14 }}
                  width={120}
                />
                <Tooltip
                  cursor={{ fill: 'hsl(var(--accent) / 0.1)' }}
                  content={<ChartTooltipContent 
                    nameKey="name"
                    formatter={(value) => `${value}%`}
                    indicator="dot"
                  />}
                />
                <Bar dataKey="proficiency" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </div>
    </section>
  );
};

export default Skills;
