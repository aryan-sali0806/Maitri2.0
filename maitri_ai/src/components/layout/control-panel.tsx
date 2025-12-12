import type { FC } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Play, Pause, Square, MessageSquarePlus, Speaker } from 'lucide-react';

interface ControlPanelProps {
  isAutoAnalysis: boolean;
  isManualAnalysis: boolean;
  isSessionStarted: boolean;
  isAssistantSpeaking: boolean;
  onToggleAutoAnalysis: () => void;
  onManualAnalysis: () => void;
  onStartSession: () => void;
  onOpenDialog: () => void;
  onToggleAssistantAudio: () => void;
}

const ControlPanel: FC<ControlPanelProps> = ({
  isAutoAnalysis,
  isManualAnalysis,
  isSessionStarted,
  isAssistantSpeaking,
  onToggleAutoAnalysis,
  onManualAnalysis,
  onStartSession,
  onOpenDialog,
  onToggleAssistantAudio,
}) => {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Control Panel</CardTitle>
        <CardDescription>
          Manage the wellbeing monitoring session.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {!isSessionStarted ? (
          <Button onClick={onStartSession} size="lg">
            <Play className="mr-2" />
            Start Session
          </Button>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4">
              <Button
                onClick={onToggleAutoAnalysis}
                disabled={isManualAnalysis}
              >
                {isAutoAnalysis ? (
                  <Pause className="mr-2" />
                ) : (
                  <Play className="mr-2" />
                )}
                {isAutoAnalysis ? 'Pause Auto' : 'Start Auto'}
              </Button>
              <Button onClick={onManualAnalysis} disabled={isAutoAnalysis}>
                <Square className="mr-2" />
                Run Now
              </Button>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium">Actions</h3>
              <Button variant="outline" onClick={onOpenDialog}>
                <MessageSquarePlus className="mr-2" />
                Initiate Support Dialog
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default ControlPanel;
