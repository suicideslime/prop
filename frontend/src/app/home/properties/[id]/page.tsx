import PropertyDetails from './PropertyDetails';

export default function PropertyPage({ params }: { params: { id: string } }) {
  return <PropertyDetails propertyId={params.id} />;
}

