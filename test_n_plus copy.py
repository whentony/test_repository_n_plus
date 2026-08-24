def get_user_comments():
    # Simulando chamada ORM (Django)
    users = User.objects.all()
    comments = []
    
    for user in users:
        # Isso deve disparar o alerta de N+1
        user_comments = Comment.objects.filter(user_id=user.id)
        comments.extend(user_comments)
        
    return comments
