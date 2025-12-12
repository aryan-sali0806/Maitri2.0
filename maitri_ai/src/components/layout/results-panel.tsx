import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

interface ResultsPanelProps {
  emotion: string;
  emotionReason: string;
  posture: string;
  postureReason: string;
  isLoading: boolean;
}

const emotionEmojis: { [key: string]: string } = {
  Happy: '😊',
  Sad: '😔',
  Neutral: '😐',
  Stressed: '😟',
  Anxious: '😬',
  Fatigued: '😴',
};

const ResultsPanel: FC<ResultsPanelProps> = ({
  emotion,
  emotionReason,
  posture,
  postureReason,
  isLoading,
}) => {
  const getEmoji = (emotion: string) => emotionEmojis[emotion] || '';

  const renderContent = () => {
    if (isLoading) {
      return (
        <>
          <div>
            <h3 className="font-semibold mb-2">Emotional State</h3>
            <div className="space-y-2">
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Physical Posture</h3>
            <div className="space-y-2">
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
        </>
      );
    }

    if (!emotion && !posture) {
        return (
            <div className="text-center text-muted-foreground">
                <p>Run an analysis to see results.</p>
            </div>
        )
    }

    return (
      <>
        {emotion && (
          <div>
            <h3 className="font-semibold mb-2">Emotional State</h3>
            <Badge variant={emotion === 'Neutral' || emotion === 'Happy' || emotion === 'Relaxed' ? 'default' : 'destructive'}>
              {getEmoji(emotion)} {emotion}
            </Badge>
            <p className="text-sm text-muted-foreground mt-2">{emotionReason}</p>
          </div>
        )}
        {posture && (
          <div>
            <h3 className="font-semibold mb-2">Physical Posture</h3>
            <Badge variant={posture === 'Upright' || posture === 'Relaxed' ? 'default' : 'destructive'}>
              {posture}
            </Badge>
            <p className="text-sm text-muted-foreground mt-2">{postureReason}</p>
          </div>
        )}
      </>
    );
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Analysis Results</CardTitle>
        <CardDescription>
          AI-powered assessment of the astronaut&apos;s wellbeing.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {renderContent()}
      </CardContent>
    </Card>
  );
};

export default ResultsPanel;
