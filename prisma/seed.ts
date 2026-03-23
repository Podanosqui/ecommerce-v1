import { prisma } from "../lib/prisma"

async function main() {
    const admin = await prisma.user.create({
        data: {
            name: "Admin",
            email: "admin@store.com",
            password: "123456",
            role: "admin",
        },
    })

    console.log("Admin criado:", admin)
}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect()
    })