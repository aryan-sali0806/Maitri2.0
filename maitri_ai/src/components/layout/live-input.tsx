import type { FC } from 'react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface LiveInputProps {
  videoRef: React.RefObject<HTMLVideoElement>;
  hasCameraPermission: boolean;
}

const LiveInput: FC<LiveInputProps> = ({ videoRef, hasCameraPermission }) => {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Live Input</CardTitle>
        <CardDescription>
          Real-time video feed from the astronaut&apos;s camera.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="aspect-video w-full bg-muted rounded-md overflow-hidden">
          <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted />
        </div>
        {!hasCameraPermission && (
          <Alert variant="destructive" className="mt-4">
            <AlertTitle>Camera Access Required</AlertTitle>
            <AlertDescription>
              Please allow camera access to use this feature.
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};

export default LiveInput;
