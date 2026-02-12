import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './book.entity';

@Injectable()
export class BooksService implements OnModuleInit {
    constructor(
        @InjectRepository(Book)
        private booksRepository: Repository<Book>,
    ) { }

    async onModuleInit() {
        // Clear existing data to ensure fresh seed
        await this.booksRepository.clear();

        const initialBooks = [
            {
                title: 'The Midnight Library',
                author: 'Matt Haig',
                publisher: 'Viking',
                isBestseller: true,
                status: 'AVAILABLE',
                imageUrl: '/books/midnight_library.jpg',
                rentalPrice: 1500,
                salePrice: 18000,
            },
            {
                title: 'Atomic Habits',
                author: 'James Clear',
                publisher: 'Avery',
                isBestseller: true,
                status: 'RENTED',
                imageUrl: '/books/atomic_habits.jpg',
                rentalPrice: 1200,
                salePrice: 16500,
            },
            {
                title: 'Sapiens',
                author: 'Yuval Noah Harari',
                publisher: 'Harper',
                isBestseller: true,
                status: 'AVAILABLE',
                imageUrl: '/books/sapiens.jpg',
                rentalPrice: 2000,
                salePrice: 25000,
            },
            {
                title: 'The Psychology of Money',
                author: 'Morgan Housel',
                publisher: 'Harriman House',
                isBestseller: true,
                status: 'AVAILABLE',
                imageUrl: '/books/psychology_of_money.jpg',
                rentalPrice: 1300,
                salePrice: 19000,
            },
            // Additional 16 books
            { title: 'Clean Code', author: 'Robert C. Martin', publisher: 'Prentice Hall', isBestseller: false, status: 'AVAILABLE', imageUrl: '/books/clean_code.jpg', rentalPrice: 1800, salePrice: 32000 },
            { title: 'The Pragmatic Programmer', author: 'Andrew Hunt', publisher: 'Addison-Wesley', isBestseller: false, status: 'AVAILABLE', imageUrl: '/books/pragmatic_programmer.jpg', rentalPrice: 1900, salePrice: 35000 },
            { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', publisher: 'MIT Press', isBestseller: false, status: 'RENTED', imageUrl: '/books/intro_to_algorithms.jpg', rentalPrice: 2500, salePrice: 45000 },
            { title: 'Design Patterns', author: 'Erich Gamma', publisher: 'Addison-Wesley', isBestseller: false, status: 'AVAILABLE', imageUrl: '/books/design_patterns.jpg', rentalPrice: 1800, salePrice: 38000 },
            { title: 'Refactoring', author: 'Martin Fowler', publisher: 'Addison-Wesley', isBestseller: false, status: 'AVAILABLE', imageUrl: '/books/self_help.svg', rentalPrice: 1800, salePrice: 36000 }, // Failed download
            { title: 'Head First Design Patterns', author: 'Eric Freeman', publisher: 'O\'Reilly', isBestseller: false, status: 'AVAILABLE', imageUrl: '/books/self_help.svg', rentalPrice: 1700, salePrice: 33000 }, // Failed download
            { title: 'Effective Java', author: 'Joshua Bloch', publisher: 'Addison-Wesley', isBestseller: false, status: 'AVAILABLE', imageUrl: '/books/self_help.svg', rentalPrice: 1600, salePrice: 30000 }, // Failed download
            { title: 'You Don\'t Know JS', author: 'Kyle Simpson', publisher: 'O\'Reilly', isBestseller: false, status: 'AVAILABLE', imageUrl: '/books/you_dont_know_js.jpg', rentalPrice: 1200, salePrice: 22000 },
            { title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', publisher: 'O\'Reilly', isBestseller: false, status: 'AVAILABLE', imageUrl: '/books/js_good_parts.jpg', rentalPrice: 1100, salePrice: 18000 },
            { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', publisher: 'No Starch Press', isBestseller: false, status: 'RENTED', imageUrl: '/books/self_help.svg', rentalPrice: 1300, salePrice: 24000 }, // Failed download
            { title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', publisher: 'Scholastic', isBestseller: true, status: 'AVAILABLE', imageUrl: '/books/harry_potter_1.jpg', rentalPrice: 1000, salePrice: 15000 },
            { title: 'The Lord the Rings', author: 'J.R.R. Tolkien', publisher: 'Houghton Mifflin', isBestseller: true, status: 'AVAILABLE', imageUrl: '/books/lotr.jpg', rentalPrice: 2200, salePrice: 38000 },
            { title: 'The Hobbit', author: 'J.R.R. Tolkien', publisher: 'Houghton Mifflin', isBestseller: true, status: 'AVAILABLE', imageUrl: '/books/hobbit.jpg', rentalPrice: 1800, salePrice: 25000 },
            { title: '1984', author: 'George Orwell', publisher: 'Signet Classic', isBestseller: true, status: 'AVAILABLE', imageUrl: '/books/1984.jpg', rentalPrice: 800, salePrice: 12000 },
            { title: 'Animal Farm', author: 'George Orwell', publisher: 'Signet Classic', isBestseller: false, status: 'AVAILABLE', imageUrl: '/books/animal_farm.jpg', rentalPrice: 700, salePrice: 10000 },
            { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', publisher: 'Scribner', isBestseller: false, status: 'AVAILABLE', imageUrl: '/books/great_gatsby.jpg', rentalPrice: 900, salePrice: 14000 },
        ];
        await this.booksRepository.save(initialBooks);
        console.log('Seeded initial books data');
    }

    findAll(): Promise<Book[]> {
        return this.booksRepository.find();
    }

    findOne(id: number): Promise<Book | null> {
        return this.booksRepository.findOneBy({ id });
    }

    async create(book: Book): Promise<Book> {
        return this.booksRepository.save(book);
    }
}
