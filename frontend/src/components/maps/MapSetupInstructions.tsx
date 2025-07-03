
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MapSetupInstructionsProps {
  className?: string;
}

const MapSetupInstructions = ({ className = "" }: MapSetupInstructionsProps) => {
  return (
    <div className={className}>
      <Alert variant="destructive" className="bg-amber-50 border-amber-200">
        <AlertCircle className="h-4 w-4 text-amber-600" />
        <AlertTitle className="text-amber-800">Google Maps Setup Required</AlertTitle>
        <AlertDescription className="text-amber-700">
          <p className="mb-3">
            To enable map functionality, please add your Google Maps API key to the environment variables.
          </p>
          <ol className="list-decimal ml-5 space-y-1 text-sm">
            <li>Create a Google Maps API key in the <a href="https://console.cloud.google.com/google/maps-apis/start" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Google Cloud Console</a></li>
            <li>Enable the Google Maps JavaScript API</li>
            <li>Add the API key to the <code className="bg-gray-100 px-1 py-0.5 rounded">.env</code> file as <code className="bg-gray-100 px-1 py-0.5 rounded">VITE_GOOGLE_MAPS_API_KEY=your_api_key_here</code></li>
            <li>Restart your development server</li>
          </ol>
        </AlertDescription>
      </Alert>
    </div>
  );
};

export default MapSetupInstructions;
