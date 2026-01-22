import { client } from "@/lib/rpc"
import {useQuery} from "@tanstack/react-query"
import { Client } from "node-appwrite"

export const useCurrent = () => {
    const query = useQuery({
        queryKey: ["current"],
        queryFn: async () => {
            const response = await client.api.auth.current.$get();
            if(!response.ok) {
                return null;
            }
            const {data} = await response.json();
        }
    })

    return query;
}