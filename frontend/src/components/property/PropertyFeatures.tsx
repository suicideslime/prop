
import { BedDouble, Bath, Ruler, Check } from 'lucide-react';

interface PropertyFeaturesProps {
  beds: number;
  baths: number;
  size: string | number;
  // Add missing props
  acceptsInstallments?: boolean;
  allowsRoomSharing?: boolean;
}

const PropertyFeatures = ({ 
  beds, 
  baths, 
  size,
  acceptsInstallments,
  allowsRoomSharing
}: PropertyFeaturesProps) => {
  // Convert size to string to allow both number and string values
  const sizeDisplay = typeof size === 'number' ? `${size}m²` : size;
  
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-6">
        {beds > 0 && (
          <div className="flex items-center gap-2">
            <BedDouble className="h-5 w-5 text-gray-500" />
            <span className="font-medium">
              {beds} {beds === 1 ? 'Bed' : 'Beds'}
            </span>
          </div>
        )}
        
        {baths > 0 && (
          <div className="flex items-center gap-2">
            <Bath className="h-5 w-5 text-gray-500" />
            <span className="font-medium">
              {baths} {baths === 1 ? 'Bath' : 'Baths'}
            </span>
          </div>
        )}
        
        {size && (
          <div className="flex items-center gap-2">
            <Ruler className="h-5 w-5 text-gray-500" />
            <span className="font-medium">{sizeDisplay}</span>
          </div>
        )}
      </div>
      
      {/* Additional features */}
      {(acceptsInstallments || allowsRoomSharing) && (
        <div className="space-y-2 pt-2 border-t">
          <h4 className="font-medium">Additional Features:</h4>
          <ul className="space-y-1">
            {acceptsInstallments && (
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span>Accepts Installment Payments</span>
              </li>
            )}
            {allowsRoomSharing && (
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span>Allows Room Sharing</span>
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default PropertyFeatures;
