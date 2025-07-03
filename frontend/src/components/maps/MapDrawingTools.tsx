import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { MapPin, Square, Triangle, Circle, X, Check } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface MapDrawingToolsProps {
  map: google.maps.Map | null;
  onAreaChange?: (area: google.maps.LatLngBounds | null) => void;
  onDrawingComplete?: (shape: any, type: string) => void;
  className?: string;
}

type DrawingMode = 'marker' | 'rectangle' | 'polygon' | 'circle' | null;

const MapDrawingTools = ({ 
  map, 
  onAreaChange,
  onDrawingComplete,
  className = ''
}: MapDrawingToolsProps) => {
  const [drawingMode, setDrawingMode] = useState<DrawingMode>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const drawingManagerRef = useRef<google.maps.drawing.DrawingManager | null>(null);
  const activeShapeRef = useRef<any>(null);

  useEffect(() => {
    if (!map || !window.google) return;

    // Initialize the drawing manager
    const drawingManager = new window.google.maps.drawing.DrawingManager({
      drawingMode: null,
      drawingControl: false,
      markerOptions: {
        draggable: true,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: "#E21B70",
          fillOpacity: 1,
          strokeColor: "#FFFFFF",
          strokeWeight: 2,
        },
      },
      rectangleOptions: {
        strokeColor: "#E21B70",
        strokeOpacity: 0.8,
        strokeWeight: 2,
        fillColor: "#E21B70",
        fillOpacity: 0.2,
        editable: true,
      },
      polygonOptions: {
        strokeColor: "#E21B70",
        strokeOpacity: 0.8,
        strokeWeight: 2,
        fillColor: "#E21B70",
        fillOpacity: 0.2,
        editable: true,
      },
      circleOptions: {
        strokeColor: "#E21B70",
        strokeOpacity: 0.8,
        strokeWeight: 2,
        fillColor: "#E21B70",
        fillOpacity: 0.2,
        editable: true,
      },
    });

    drawingManager.setMap(map);
    drawingManagerRef.current = drawingManager;

    // Set up event listeners for drawing completion
    window.google.maps.event.addListener(drawingManager, 'overlaycomplete', (event: any) => {
      // Switch back to non-drawing mode after shape is complete
      drawingManager.setDrawingMode(null);
      setDrawingMode(null);
      setIsDrawing(false);

      // Set the newly created shape as the active shape
      if (activeShapeRef.current) {
        activeShapeRef.current.setMap(null);
      }
      activeShapeRef.current = event.overlay;

      // Get the bounds of the shape for filtering
      let bounds: google.maps.LatLngBounds | null = null;
      
      if (event.type === 'rectangle') {
        bounds = event.overlay.getBounds();
      } else if (event.type === 'polygon') {
        bounds = new google.maps.LatLngBounds();
        const path = event.overlay.getPath();
        path.forEach((point: google.maps.LatLng) => {
          bounds?.extend(point);
        });
      } else if (event.type === 'circle') {
        const center = event.overlay.getCenter();
        const radius = event.overlay.getRadius();
        bounds = new google.maps.LatLngBounds();
        
        // Approximate the circle with a square for bounds
        const north = google.maps.geometry.spherical.computeOffset(center, radius, 0);
        const south = google.maps.geometry.spherical.computeOffset(center, radius, 180);
        const east = google.maps.geometry.spherical.computeOffset(center, radius, 90);
        const west = google.maps.geometry.spherical.computeOffset(center, radius, 270);
        
        bounds.extend(north);
        bounds.extend(south);
        bounds.extend(east);
        bounds.extend(west);
      } else if (event.type === 'marker') {
        // For markers, we can create a small bounds around the point
        const position = event.overlay.getPosition();
        bounds = new google.maps.LatLngBounds();
        bounds.extend(position);
        
        // Extend slightly to create a small area
        const northEast = google.maps.geometry.spherical.computeOffset(position, 500, 45);
        const southWest = google.maps.geometry.spherical.computeOffset(position, 500, 225);
        bounds.extend(northEast);
        bounds.extend(southWest);
      }
      
      if (onAreaChange) {
        onAreaChange(bounds);
      }
      
      if (onDrawingComplete) {
        onDrawingComplete(event.overlay, event.type);
      }
    });

    return () => {
      if (drawingManagerRef.current) {
        drawingManagerRef.current.setMap(null);
      }
    };
  }, [map, onAreaChange, onDrawingComplete]);

  const setDrawingManagerMode = (mode: DrawingMode) => {
    if (!drawingManagerRef.current) return;
    
    if (mode === drawingMode) {
      // Toggle off if same mode is clicked
      drawingManagerRef.current.setDrawingMode(null);
      setDrawingMode(null);
      setIsDrawing(false);
    } else {
      // Set new drawing mode
      let googleDrawingMode = null;
      
      switch (mode) {
        case 'marker':
          googleDrawingMode = google.maps.drawing.OverlayType.MARKER;
          break;
        case 'rectangle':
          googleDrawingMode = google.maps.drawing.OverlayType.RECTANGLE;
          break;
        case 'polygon':
          googleDrawingMode = google.maps.drawing.OverlayType.POLYGON;
          break;
        case 'circle':
          googleDrawingMode = google.maps.drawing.OverlayType.CIRCLE;
          break;
      }
      
      drawingManagerRef.current.setDrawingMode(googleDrawingMode);
      setDrawingMode(mode);
      setIsDrawing(true);
    }
  };

  const clearDrawing = () => {
    if (activeShapeRef.current) {
      activeShapeRef.current.setMap(null);
      activeShapeRef.current = null;
      
      if (onAreaChange) {
        onAreaChange(null);
      }
    }
  };

  return (
    <div className={`${className} flex items-center space-x-1 bg-white rounded-md shadow-sm p-1`}>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              size="icon" 
              variant={drawingMode === 'marker' ? 'default' : 'outline'} 
              className={`h-8 w-8 ${drawingMode === 'marker' ? 'bg-propitious-primary text-white' : ''}`}
              onClick={() => setDrawingManagerMode('marker')}
            >
              <MapPin className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Place Marker</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              size="icon" 
              variant={drawingMode === 'rectangle' ? 'default' : 'outline'} 
              className={`h-8 w-8 ${drawingMode === 'rectangle' ? 'bg-propitious-primary text-white' : ''}`}
              onClick={() => setDrawingManagerMode('rectangle')}
            >
              <Square className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Draw Rectangle</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              size="icon" 
              variant={drawingMode === 'polygon' ? 'default' : 'outline'} 
              className={`h-8 w-8 ${drawingMode === 'polygon' ? 'bg-propitious-primary text-white' : ''}`}
              onClick={() => setDrawingManagerMode('polygon')}
            >
              <Triangle className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Draw Polygon</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              size="icon" 
              variant={drawingMode === 'circle' ? 'default' : 'outline'} 
              className={`h-8 w-8 ${drawingMode === 'circle' ? 'bg-propitious-primary text-white' : ''}`}
              onClick={() => setDrawingManagerMode('circle')}
            >
              <Circle className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Draw Circle</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      {isDrawing && (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                size="icon" 
                variant="default"
                className="h-8 w-8 bg-green-600 hover:bg-green-700"
                onClick={() => {
                  setDrawingManagerMode(null);
                }}
              >
                <Check className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Finish Drawing</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}

      {activeShapeRef.current && (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                size="icon" 
                variant="destructive"
                className="h-8 w-8"
                onClick={clearDrawing}
              >
                <X className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Clear Drawing</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
    </div>
  );
};

export default MapDrawingTools; 