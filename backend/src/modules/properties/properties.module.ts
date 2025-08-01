import { PropertyController } from "./properties.controller";
import { PropertyService } from "./properties.services";

const propertyService = new PropertyService();
const propertyController = new PropertyController(propertyService);

export { propertyController, propertyService };
    