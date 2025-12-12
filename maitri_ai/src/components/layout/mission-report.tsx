import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface MissionReportProps {
  report: string;
}

const MissionReport: FC<MissionReportProps> = ({ report }) => {
  const reportParagraphs = report.split('\n').filter(p => p.trim() !== '');

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Astronaut's Report</CardTitle>
        <CardDescription>
          A summary of the latest wellbeing analysis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64 w-full rounded-md border p-4">
          <div className="font-body text-sm space-y-4">
            {reportParagraphs.map((paragraph, index) => (
              <p key={index} className="text-justify">
                {paragraph}
              </p>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default MissionReport;
