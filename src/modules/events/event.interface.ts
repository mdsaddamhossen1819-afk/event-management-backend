export interface IEvent {
    id?: number;
    title: string;
    description: string;
    category: string;
    date: Date;
    location: string;
    total_seats: number;
    price: number;
    created_at?: Date;
    updated_at?: Date;
}