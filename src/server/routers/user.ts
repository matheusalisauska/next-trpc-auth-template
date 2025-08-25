import { prisma } from "@/lib/prisma";
import { authProcedure, router } from "../trpc";


export const userRouter = router({
    getUsers: authProcedure.query(async({ctx}) => {
      return await prisma.user.findMany()
    }),
})
