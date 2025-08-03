import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { User } from "src/users/entities/user.entity";

@Entity()
export class Todo {
    @PrimaryGeneratedColumn({
        type:'bigint',
        name: 'todo_id'
    })
    todo_id: number;

    @Column({
        type: 'text',
        name: 'title',
    })
    title: string;

    @Column({
        type: 'text',
        name: 'description',
        nullable: true
    })
    description:string;

    @Column({
        type: 'boolean',
        name: 'completed',
        default: false
    })
    completed: boolean;

    // Add user relationship
    @ManyToOne(() => User)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({
        type: 'bigint',
        name: 'user_id',
    })
    user_id: number;

}
