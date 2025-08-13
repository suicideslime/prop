import {prisma } from "../../config/prisma"
import { AppError } from "../../middleware/errorHandler"
import { ProfileCreate} from "../../schemas/profile.schema"
import { GetProfile } from "../../schemas/profile.schema"


export class ProfileService{
    public async create (data:ProfileCreate){

        const {user_id,full_name,email,image} = data
        const existing = await prisma.profile.findFirst({
            where:{
                user_id,
                email
            }
        })
        if (existing){
            return await prisma.profile.update({
                where: { id: existing.id },
                data: {
                  full_name,
                  email,
                  image,
            }
        })
        }else{
            return await prisma.profile.create({
                data: {
                  user_id,
                  full_name,
                  email,
                  image,
                },
              });
        }
         
    }
    public async retrieve(data:GetProfile){
        const{user_id,email} = data
        return await prisma.profile.findFirst({
            where:{
                user_id,
                email
            }
        })
    }
    public async updateBankDetails(data:any){
        const {user_id,bank_name,account_number,account_name,bank_code} = data
        const existing = await prisma.bankAccount.findFirst({
            where:{
                user_id
            }
        })
        if (!existing){
            const newBankDetails = await prisma.bankAccount.create({
                data: {
                  user_id,
                  bank_name,
                    account_number,
                    account_name,
                    bank_code
                },
              });
            return newBankDetails
        }
        if (existing){
            return await prisma.bankAccount.update({
                where: { id: existing.id },
                data: {
                  bank_name,
                  account_number,
                  account_name,
                  bank_code
                  
                },
              });
        }
} 
}