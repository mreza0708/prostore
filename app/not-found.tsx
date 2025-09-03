'use client'

import { APP_NAME } from "@/lib/constants";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import logo from '@/public/images/logo.svg'


const NotFoundPage = () => {
    return ( <div className="flex flex-col items-center justify-center min-h-screen">
            <Image src={logo} width={48} height={48} alt={`${APP_NAME} logo`} 
            
                priority={true}
            />
            <div className="p-6 rounded-lg shadow-md text-center">

                <h1 className="text-3xl font-bold mb-4">صفحه مورد نظر یافت نشد!</h1>
                <p className="text-red-600"> احتمالا پات رفته رو سیم! </p>
                <Button variant='outline' className="mt-4 ml-2" onClick={()=> (window.location.href='/')}>
                    برگشت به خانه

                </Button>
            </div>



    </div>);
}
 
export default NotFoundPage;