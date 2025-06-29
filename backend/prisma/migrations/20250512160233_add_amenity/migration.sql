-- CreateTable
CREATE TABLE amenities (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "icon" TEXT,

    CONSTRAINT amenities_pkey PRIMARY KEY ("id")
);
