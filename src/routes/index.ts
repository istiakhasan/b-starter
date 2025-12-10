
import express from 'express'
import { UserRouter } from '../app/modules/users/users.route';
const router=express.Router()


const moduleRoutes=[
    {
        path:'/users',
        route:UserRouter
    }
]
moduleRoutes.forEach((route:any) => router.use(route.path, route.route));


export default router