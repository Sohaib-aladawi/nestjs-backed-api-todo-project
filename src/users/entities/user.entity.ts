import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { Todo } from "src/todos/entities/todo.entity";

@Entity()
export class User {
    @PrimaryGeneratedColumn({
        type: 'bigint',
        name: 'uid'
    })
    uid: number;

    @Column({
        type: 'tinytext',
        name: 'username',
        nullable: false
    })
    username: string;

    @Column({
        type: 'text',
        name: 'hashpassword',
        nullable: false
    })
    hashpassword: string;

    @Column({
        type: 'text',
        name: 'email'
    })
    email: string;

    // Add todos relationship
    @OneToMany(() => Todo, todo => todo.user)
    todos: Todo[];
}
