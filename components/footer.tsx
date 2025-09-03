import { APP_NAME } from "@/lib/constants";

const Footer = () => {

    const currentYeat = new Date().getFullYear()

    return (  
        <footer className="border-t">
            <div className="p-5 flex-center">

            {currentYeat} {APP_NAME}.کلیه حقوق محفوظ است

            </div>



        </footer>
    );
}
 
export default Footer;