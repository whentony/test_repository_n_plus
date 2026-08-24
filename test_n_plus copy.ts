async function getUserPosts() {
    // Simulando chamada ORM (Prisma)
    const users = await prisma.user.findMany();
    const allPosts = [];
    
    for (const user of users) {
        // Isso deve disparar o alerta de N+1
        const userPosts = await prisma.post.findMany({ where: { userId: user.id } });
        allPosts.push(...userPosts);
    }
    
    return allPosts;
}
