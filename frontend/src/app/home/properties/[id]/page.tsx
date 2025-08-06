

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/ui/icons';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import { Property } from '@/types/property';
import { api } from '@/services/api';
import PropertyDetails from './PropertyDetails';
import {use} from 'react'

export default function PropertyPage({ params }: { params: { id: string } }) {
  return <PropertyDetails propertyId={params.id} />;
}

