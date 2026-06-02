// bibliotecas utilizadas
// acessar as variáveis de ambiente (.env)
import 'dotenv/config';
// conexão com o PostgreSQL
import pg from 'pg';

// criar uma variável local de conexão
// pool de conexão = intermediário entre o banco e a aplicação
const { Pool } = pg;

export class DatabasePostgreSQL {
    // criar uma variável auxiliar
    // para iniciar uma conexão com o banco de dados
    #pool = new Pool({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_DATABASE
    });

    // método de listagem dos livros
    async list() {
        const result = await this.#pool.query("SELECT * FROM books");
        // retorno os resultados encontrados
        return result.rows;
    }
    // insert
    async create(book){
        await this.#pool.query(`
            INSERT INTO books(
                title,
                author,
                year,
                category
            ) 
            VALUES ($1, $2, $3, $4)   
        `,
        [
            book.title,
            book.author,
            book.year,
            book.category
        ]);

    }
    // update
    // delete
}