import { Option, Order } from 'effect';

import type { Book } from '@src/content.config';

const byDateDesc = (key: keyof Book['readDate']) =>
	Order.mapInput(
		Option.makeOrder(Order.flip(Order.Date)),
		({ readDate }: Book) => Option.fromNullishOr(readDate[key]),
	);

export const booksStarted: Book[] = [
	{
		title: 'The Pragmatic Programmer',
		readDate: {
			start: new Date('2024-8-25'),
			end: new Date('2024-10-13'),
		},
		author: 'Andy Hunt and Dave Thomas',
		rating: 5,
	},
	{
		title: 'Learn Bash the Hard Way',
		readDate: {
			start: new Date('2025-2-28'),
			end: new Date('2025-3-22'),
		},
		author: 'Ian Miell',
		rating: 5,
	},
	{
		title: 'DNS and BIND',
		readDate: {
			start: new Date('2025-3-25'),
			end: new Date('2025-4-04'),
		},
		author: 'Cricket Liu and Paul Albitz',
		rating: 5,
	},
	{
		title: 'Forget a Mentor, Find a Sponsor',
		readDate: {
			start: new Date('2024-10-03'),
			end: new Date('2024-10-29'),
		},
		author: 'Sylvia Ann Hewlett',
		rating: 5,
	},
	{
		title: 'The Rust Programming Language',
		readDate: {
			start: new Date('2023-03-23'),
			end: new Date('2024-09-07'),
		},
		author: 'Steve Klabnik and Carol Nichols',
		rating: 5,
	},
	{
		title: "Learn You a Haskell for Great Good! A Beginner's Guide",
		readDate: {
			start: new Date('2024-10-31'),
			end: new Date('2025-2-20'),
		},
		author: 'Miran Lipovaca',
		rating: 4,
	},
	{
		title: 'The Subtle Art of Not Giving a F*ck',
		readDate: {
			start: new Date('2024-12-21'),
			end: new Date('2025-01-09'),
		},
		author: 'Mark Manson',
		rating: 3,
	},
	{
		title: 'Never Eat Alone',
		readDate: {
			start: new Date('2025-01-09'),
			end: new Date('2025-4-15'),
		},
		author: 'Keith Ferrazzi',
		rating: 4,
	},
	{
		title: 'Asynchronous Programming in Rust',
		readDate: {
			start: new Date('2025-1-2'),
			end: new Date('2025-2-3'),
		},
		author: 'Carl Fredrik Samson',
		rating: 5,
	},
	{
		title: "Professor Frisby's Mostly Adequate Guide to Functional Programming",
		readDate: {
			start: new Date('2023-06-19'),
			end: new Date('2023-08-19'),
		},
		author: 'Brian Lonsdorf',
		rating: 5,
	},
	{
		title: 'UNIX and Linux System Administration Handbook (First Half)',
		author: 'Evi Nemeth, Garth Snyder, Trent Hein, Ben Whaley, and Dan Mackin',
		readDate: {
			start: new Date('2025-2-4'),
			end: new Date('2025-2-27'),
		},
		rating: 5,
	},
	{
		title: 'Linchpin',
		author: 'Seth Godin',
		readDate: {
			start: new Date('2025-4-15'),
			end: new Date('2025-5-11'),
		},
		rating: 4,
	},
	{
		title: 'REST in Practice',
		author: 'Ian Robinson, Jim Webber, and Savas Parastatidis',
		readDate: {
			start: new Date('2025-4-15'),
			end: new Date('2025-5-20'),
		},
		rating: 4,
	},
	{
		title: 'Seven Habits of Highly Effective People',
		author: 'Stephen Covey',
		readDate: {
			start: new Date('2025-5-12'),
			end: new Date('2025-7-19'),
		},
		rating: 4,
	},
	{
		title: 'Joy of React',
		author: 'Josh Comeau',
		readDate: {
			start: new Date('2025-5-11'),
			end: new Date('2025-6-9'),
		},
		rating: 5,
	},
	{
		title: 'Effective Rust',
		author: 'David Drysdale',
		readDate: {
			start: new Date('2025-5-20'),
			end: new Date('2025-6-9'),
		},
		rating: 5,
	},
	{
		title: 'Learn System Design in a Hurry',
		author: 'hellointerview.com',
		readDate: {
			start: new Date('2025-5-20'),
			end: new Date('2025-7-18'),
		},
		rating: 5,
	},
	{
		title: 'Testing JavaScript',
		author: 'Kent C. Dodds',
		readDate: {
			start: new Date('2025-6-20'),
			end: new Date('2025-7-18'),
		},
		rating: 5,
	},
	{
		title: 'Designing Data–Intensive Applications (1st Edition)',
		author: 'Martin Kleppmann',
		readDate: {
			start: new Date('2025-6-16'),
			end: new Date('2025-7-18'),
		},
		rating: 5,
	},
	{
		title: 'Zero to Production In Rust',
		author: 'Luca Palmieri',
		readDate: { start: new Date('2025-8-20'), end: new Date('2025-9-21') },
		rating: 5,
	},
	{
		title: 'AI Engineering',
		author: 'Chip Huyen',
		readDate: { start: new Date('2025-8-22'), end: new Date('2025-9-21') },
		rating: 5,
	},
	{
		title: 'The Pragmatic Programmer',
		readDate: {
			start: new Date('2025-8-22'),
			end: new Date('2025-9-21'),
		},
		author: 'Andy Hunt and Dave Thomas',
		rating: 5,
	},
	{
		title: 'Writing for Developers: Blogs that Get Read',
		author: 'Cynthia Dunlop and Piotr Sarna',
		readDate: { start: new Date('2025-12-15'), end: new Date('2026-3-1') },
		rating: 5,
	},
	{
		title: "Computer Science: A Programmer's Perspective (First Half)",
		author: 'J. Glenn Brookshear and Dennis Brylow',
		readDate: { start: new Date('2026-2-4'), end: new Date('2026-3-10') },
		rating: 5,
	},
	{
		title:
			'Clean Code: A Handbook of Agile Software Craftsmanship, Second Edition',
		author: 'Robert Martin',
		readDate: { start: new Date('2026-3-15'), end: new Date('2026-3-25') },
		rating: 2,
	},
	{
		title: 'Functional Programming in Scala, Second Edition',
		author: 'Michael Pilquist, Rúnar Bjarnason, and Paul Chiusano',
		readDate: { start: new Date('2026-4-18'), end: new Date('2026-5-19') },
		rating: 5,
	},
	{
		title: "The Staff Engineer's Path",
		author: 'Tanya Reilly',
		readDate: { start: new Date('2026-5-14'), end: new Date('2026-7-11') },
		rating: 5,
	},
	{
		title: 'Building Evolutionary Architectures: Support Constant Change',
		author: 'Neal Ford, Patrick Kua, and Rebecca Parsons',
		readDate: { start: new Date('2026-8-20'), end: new Date('2026-10-30') },
		rating: 4,
	},
	{
		title: 'Advanced Rust',
		author: 'Nouman Azam',
		readDate: { start: new Date('2026-8-26'), end: null },
		rating: null,
	},
	{
		title: 'Learning Domain-Driven Design',
		author: 'Vlad Khononov',
		readDate: { start: new Date('2026-8-28'), end: new Date('2026-10-30') },
		rating: 4,
	},
	{
		title: 'PostgreSQL Mistakes and How to Avoid Them',
		author: 'Jimmy Angelakos',
		readDate: { start: new Date('2026-9-2'), end: new Date('2026-9-24') },
		rating: 4.5,
	},
	{
		title: "The Developer's Guide to AI",
		author: 'Jacob Orshalick, Jerry M. Reghunadh, and Danny Thompson',
		readDate: { start: new Date('2026-9-24'), end: null },
		rating: null,
	},
	{
		title: 'Learning Spring Boot 4, Fourth Edition',
		author:
			'Wanderson Xesquevixos, Ranga Rao Karanam, Magnus Larsson, and Greg L. Turnquist',
		readDate: { start: new Date('2026-10-30'), end: new Date('2026-11-13') },
		rating: 5,
	},
	{
		title: 'Data-Oriented Programming: Reduce Software Complexity',
		author: 'Yehonathan Sharvit',
		readDate: { start: new Date('2026-11-13'), end: new Date('2026-11-21') },
		rating: 2,
	},
	{
		title: 'Docker in Action, Third Edition',
		author: 'Jeff Nickoloff and Stephen Kuenzli',
		readDate: { start: new Date('2026-11-9'), end: new Date('2026-12-4') },
		rating: 4,
	},
].toSorted(Order.combine(byDateDesc('end'), byDateDesc('start')));

type UnreadBook = Omit<Book, 'readDate' | 'rating'>;
const toRead: UnreadBook[] = [
	{
		title: 'Pragmatic Type-Level Design',
		author: 'Alexander Granin',
	},
	{
		title: 'The Way of the Shepherd',
		author: 'Kevin Leman and William Pentak',
	},
	{
		title: 'The Effective Engineer',
		author: 'Edmond Lau',
		// https://writings.edmondlau.co/p/what-i-got-wrong-from-the-effective
	},
	{
		title: 'Refactoring UI',
		author: 'Adam Wathan and Steve Schoger',
	},
	{
		title: 'The Art of Application Performance Testing, 2nd Edition',
		author: 'Ian Molyneaux',
	},
	{
		title: 'Refactoring English',
		author: 'Michael Lynch',
	},
	{
		title: 'Agentic Design Patterns',
		author: 'Antonio Gulli',
	},
	{
		title: 'Compilers: Principles, Techniques, and Tools, 2nd Edition',
		author: 'Alfred V. Aho, Monica S. Lam, Ravi Sethi, and Jeffrey D. Ullman',
	},
];

export const booksToRead: Book[] = toRead.map((x) => ({
	...x,
	readDate: { start: null, end: null },
	rating: null,
}));
