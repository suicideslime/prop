import {prisma } from "../../config/prisma"
import { AppError } from "../../middleware/errorHandler"
import { ProfileCreate} from "../../schemas/profile.schema"


export class ProfileService{
    public async create (data:ProfileCreate){
        const {user_id,full_name,email} = data
            return await prisma.profile.create({
                data:{
                    user_id,full_name,email
                }
            })
    }
}