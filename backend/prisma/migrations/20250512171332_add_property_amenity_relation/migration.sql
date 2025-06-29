-- CreateTable
CREATE TABLE property_amenities (
    "propertyId" TEXT NOT NULL,
    "amenityId" TEXT NOT NULL,

    CONSTRAINT property_amenities_pkey PRIMARY KEY ("propertyId","amenityId")
);

-- AddForeignKey
ALTER TABLE property_amenities ADD CONSTRAINT property_amenities_propertyId_fkey FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE property_amenities ADD CONSTRAINT property_amenities_amenityId_fkey FOREIGN KEY ("amenityId") REFERENCES amenities("id") ON DELETE CASCADE ON UPDATE CASCADE;
