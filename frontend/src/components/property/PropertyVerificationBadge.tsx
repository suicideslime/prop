import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { 
  Shield, 
  Clock, 
  AlertTriangle, 
  FileQuestion, 
  CheckCircle 
} from "lucide-react";
import { PropertyVerificationStatus } from "@/utils/propertyUtils";

interface PropertyVerificationBadgeProps {
  status: PropertyVerificationStatus | null | undefined;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

const PropertyVerificationBadge = ({ 
  status, 
  size = "md", 
  showText = true,
  className = ""
}: PropertyVerificationBadgeProps) => {
  if (!status) return null;
  
  const iconSize = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5"
  }[size];
  
  const textSize = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base"
  }[size];
  
  // Status-based configurations
  const config = {
    'approved': {
      icon: <CheckCircle className={`${iconSize} text-white`} />,
      label: "Verified Property",
      color: "bg-green-600 hover:bg-green-700",
      tooltip: "This property's ownership has been verified by our team"
    },
    'pending': {
      icon: <Clock className={`${iconSize} text-white`} />,
      label: "Verification Pending",
      color: "bg-yellow-500 hover:bg-yellow-600",
      tooltip: "Ownership documents have been submitted and are awaiting review"
    },
    'under_review': {
      icon: <FileQuestion className={`${iconSize} text-white`} />,
      label: "Under Review",
      color: "bg-blue-500 hover:bg-blue-600",
      tooltip: "Our team is currently verifying the ownership of this property"
    },
    'rejected': {
      icon: <AlertTriangle className={`${iconSize} text-white`} />,
      label: "Verification Failed",
      color: "bg-red-500 hover:bg-red-600",
      tooltip: "This property failed our verification process. Contact support for details."
    },
    'additional_info_required': {
      icon: <Shield className={`${iconSize} text-white`} />,
      label: "Additional Info Needed",
      color: "bg-orange-500 hover:bg-orange-600",
      tooltip: "Additional information is required to verify this property"
    }
  }[status];
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge 
            variant="outline" 
            className={`${config.color} border-none flex items-center gap-1 ${className}`}
          >
            {config.icon}
            {showText && <span className={textSize}>{config.label}</span>}
          </Badge>
        </TooltipTrigger>
        <TooltipContent>
          <p>{config.tooltip}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default PropertyVerificationBadge; 