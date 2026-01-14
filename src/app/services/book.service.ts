import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class BookService {
    private apiUrl = 'https://openlibrary.org';

    constructor(private http: HttpClient) { }

    // Helper to normalize book data
    private normalizeBooks(items: any[]): any[] {
        return items.map(item => ({
            key: item.key,
            title: item.title,
            // Search API uses cover_i, Subjects API uses cover_id
            cover_id: item.cover_id || item.cover_i,
            first_publish_year: item.first_publish_year,
            subtitle: item.subtitle,
            description: item.description
        }));
    }

    // Récupérer les livres sur le sujet 'computers'
    getBooks(): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/subjects/computers.json`).pipe(
            map(data => ({ works: this.normalizeBooks(data.works) }))
        );
    }

    // Récupérer un livre par son identifiant
    getBookById(id: string): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}${id}.json`);
    }

    // Rechercher des livres par titre
    searchByTitle(title: string): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/search.json?title=${encodeURIComponent(title)}`).pipe(
            map(data => ({ docs: this.normalizeBooks(data.docs) }))
        );
    }

    // Rechercher des livres par année de publication
    searchByYear(year: number): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/search.json?first_publish_year=${year}`).pipe(
            map(data => ({ docs: this.normalizeBooks(data.docs) }))
        );
    }
}
