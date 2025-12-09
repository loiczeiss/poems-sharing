
import {Main} from "@/app/[locale]/main";
import {createClient} from "@/lib/supabase/server";


export default async function HomeLocale() {
    const supabase =  await createClient()

    // You can also use getUser() which will be slower.
    const { data } = await supabase.auth.getUser();

    const user = data?.user|| null;

    return(<Main user={user}/>)
}
