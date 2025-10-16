import { httpRouter } from "convex/server";
import { api } from "./_generated/api";
import { WebhookEvent } from "@clerk/nextjs/server";
import { Webhook } from "svix";
import { httpAction } from "./_generated/server";



const http = httpRouter()
http.route({
    path: "/clerk-webhook",
    method: "POST",
    handler: httpAction(async (ctx, request) => {
        const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;
        if (!webhookSecret) {
            throw new Error("Missing CLERK_WEBHOOK_SECRET environment variable");"
        
        }
        const svix_id = request.headers.get("svix-id");
        const svix_timestamp = request.headers.get("svix-timestamp");
        const svix_signature = request.headers.get("svix-signature");

        if (!svix_id || !svix_signature || !svix_timestamp) {
            return new Response("Missing Svix headers", { status: 400,
         
             });
        }
        const playload = await request.json();
        const body = JSON.stringify(playload);

        const wh = new Webhook(webhookSecret);
        let evt: WebhookEvent;

        try {
            evt = wh.verify(body, {
                "svix_id":svix_id,
                "svix_timestamp": svix_timestamp, 
                "svix_signature": svix_signature
            })   as WebhookEvent;           
        } catch (err) {
            console.error("Failed to verify Clerk webhook", err);
            return new Response("Invalid signature", { status: 400 });
        }   
        const eventType = evt.type;


        if(eventType === "user.created") {
            const {id, email_addresses, first_name, last_name, image_url} = evt.data;

            const email = email_addresses[0].email_address;

            const name = `${first_name || ""} ${last_name}`.trim();

                try {
                    await ctx.runMutation(api.users.syncUser, {
                        email,
                        name,
                        image: image_url,
                        clerkId: id
                    })
                }catch(error) {
                     console.log("Error creating user:", error);
                     return new Response("Error creating user", { status: 500});
                }
            }
            return new Response("User created successfully", { status: 200 });
        })
    })

