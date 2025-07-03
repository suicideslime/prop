// If this file doesn't exist yet, we'll create it
// TODO: Remove the import of 'supabase' from '@/integrations/supabase/client' and all usages of the 'supabase' variable.

export type UserRole = "admin" | "homeowner" | "user";

export interface UserProfile {
  id: string;
  full_name?: string | null;
  phone_number?: string | null;
  email?: string | null;
  is_homeowner?: boolean;
  wallet_balance?: number;
  avatar_url?: string | null;
  created_at?: string;
  updated_at?: string;
  roles?: UserRole[];
  verification_status?: string | null;
}

export const fetchUserProfile = async (userId?: string): Promise<UserProfile | null> => {
  // TODO: Implement fetchUserProfile with your backend
  return null;
};

export const getUserProfile = fetchUserProfile; // Add alias for compatibility

export const updateUserProfile = async (
  userId: string,
  updates: Partial<UserProfile>
): Promise<boolean> => {
  // TODO: Implement updateUserProfile with your backend
  return false;
};

export const getUserRoles = async (userId: string): Promise<UserRole[]> => {
  // TODO: Implement getUserRoles with your backend
  return [];
};

export const hasRole = async (userId: string, role: UserRole): Promise<boolean> => {
  // TODO: Implement hasRole with your backend
  return false;
};

export const getVerificationStatus = async (userId: string): Promise<string | null> => {
  // TODO: Implement getVerificationStatus with your backend
  return null;
};

export const toVerificationStatus = (status: string | null | undefined): string => {
  if (!status) return 'not_submitted';
  const validStatuses = [
    'pending', 'under_review', 'approved', 'rejected', 'additional_info_required', 'not_submitted'
  ];
  if (validStatuses.includes(status)) {
    return status;
  }
  return 'not_submitted';
};
