
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Shield, Clock, AlertTriangle, FileQuestion, CheckCircle2 } from "lucide-react";
import { VerificationStatus } from "@/types/supabase";

interface VerificationBadgeProps {
  status: VerificationStatus | null | undefined;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

const VerificationBadge = ({ status, size = "md", showText = true, className = "" }: VerificationBadgeProps) => {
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
      icon: <CheckCircle2 className={`${iconSize} text-white`} />,
      label: "Verified",
      color: "bg-green-600 hover:bg-green-700",
      tooltip: "This user has completed identity verification"
    },
    'pending': {
      icon: <Clock className={`${iconSize} text-white`} />,
      label: "Pending Verification",
      color: "bg-yellow-500 hover:bg-yellow-600",
      tooltip: "Verification documents have been submitted and are awaiting review"
    },
    'under_review': {
      icon: <FileQuestion className={`${iconSize} text-white`} />,
      label: "Under Review",
      color: "bg-blue-500 hover:bg-blue-600",
      tooltip: "Your verification is currently being reviewed"
    },
    'rejected': {
      icon: <AlertTriangle className={`${iconSize} text-white`} />,
      label: "Verification Failed",
      color: "bg-red-500 hover:bg-red-600",
      tooltip: "Verification was rejected. Please check your messages for details."
    },
    'additional_info_required': {
      icon: <Shield className={`${iconSize} text-white`} />,
      label: "Additional Info Needed",
      color: "bg-orange-500 hover:bg-orange-600",
      tooltip: "Additional information is required to complete your verification"
    },
    'not_submitted': {
      icon: <Shield className={`${iconSize} text-white`} />,
      label: "Not Verified",
      color: "bg-gray-400 hover:bg-gray-500",
      tooltip: "Verification has not been submitted yet"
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

export default VerificationBadge;
