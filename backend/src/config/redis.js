import {createClient} from 'redis'

export const redis = createClient({
    url: process.env.redis_url
})

redis.on(
    'error', (error) => console.log("redis error", error.message)
)

export const connectredis = async() => {
    try{
    const instance = await redis.connect();

        console.log('redis connected', instance.connection.host)
    }catch(error){
        console.log(error.message)
    }

     
}