
/// <reference types="vite/client" />

// Google Maps API type declaration
interface Window {
  google?: {
    maps: {
      Map: new (element: HTMLElement, options: any) => any;
      Marker: new (options: any) => any;
      LatLng: new (lat: number, lng: number) => any;
    }
  };
  initMap?: () => void;
}

// Vite environment variables
interface ImportMeta {
  readonly env: {
    readonly VITE_GOOGLE_MAPS_API_KEY?: string;
    [key: string]: string | undefined;
  };
}
