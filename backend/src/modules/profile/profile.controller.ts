import { catchAsync } from "../../lib/handlers";
import { ProfileService } from "./profile.service";
import { ProfileCreateSchema } from "../../schemas/profile.schema";

export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  public create = catchAsync(async (req, res, next) => {
    const profile = ProfileCreateSchema.parse(req.body);

    const _data = await this.profileService.create(profile);
    console.log(_data);

    return res.status(201).json({
      success: true,
      message: "Profile successfully created and edited",
      data: _data,
    });
  });
}