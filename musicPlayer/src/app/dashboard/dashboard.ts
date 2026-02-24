import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { SongAPI } from '../services/song-api';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit, OnDestroy {
  songs = signal<any[]>([]); 
  currentSong = signal<any | null>(null);
  playing = signal(false);
  audio = new Audio();
  baseUrl = 'http://localhost:3000/songs/';
  currentTime = signal(0);
  duration = signal(0);

  constructor(private songAPI: SongAPI) {}

  ngOnInit(): void {
    this.songAPI.getSongs().subscribe({
      next: (data) => {
        this.songs.set(data);
      },
      error: (err) => {
        console.error('Error loading songs:', err);
      }
    });
  }

  ngOnDestroy(): void {
    this.audio.pause();
    this.audio.src = '';
    this.audio.load();
  }

  playSong(song: any) {
  if (this.currentSong()?.filename !== song.filename) {
    this.audio.pause();
    this.audio = new Audio(this.baseUrl + song.filename);
    this.audio.addEventListener('ended', () => this.nextSong());

    // 👇 track progress
    this.audio.addEventListener('timeupdate', () => {
      this.currentTime.set(this.audio.currentTime);
      this.duration.set(this.audio.duration || 0);
    });
  }
  this.currentSong.set(song);
  this.audio.play();
  this.playing.set(true);
}

seek(event: any) {
  this.audio.currentTime = event.target.value;
  this.currentTime.set(this.audio.currentTime);
}

formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

  pauseSong() {
    this.audio.pause();
    this.playing.set(false);
  }

  resume() {
    if (this.playing()) { // 👈 call signal as function
      this.pauseSong();
    } else {
      this.audio.play();
      this.playing.set(true);
    }
  }

  nextSong() {
  const index = this.songs().findIndex(s => s.filename === this.currentSong()?.filename);
  const next = this.songs()[index + 1];
  if (next) this.playSong(next);
}

previousSong() {
  const index = this.songs().findIndex(s => s.filename === this.currentSong()?.filename);
  const prev = this.songs()[index - 1];
  if (prev) this.playSong(prev);
}
}