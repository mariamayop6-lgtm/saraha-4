import Redis from "ioredis"
const client = new Redis("redies://gQAAAAAAAKsvAAIgcDI1NGZkNTUzYzMOOGY3YjcDYmM5zjMOMjFlND")
client.on('error',()=.{
    console.log('Redis connection error');

});

export async function(key,value,ttl){...}


export function (key){...}

export function (key){...}