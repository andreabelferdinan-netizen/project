import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MusicService } from '../services/music.service';

@Component({
  selector: 'app-songs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './songs.component.html',
  styleUrl: './songs.component.css'
})
export class SongsComponent {
  songs: any[] = [];
  baseUrl = 'http://localhost:3000/songs/';

  currentSong: any = null;
  audio = new Audio();
  playing = false;

  constructor(private musicService: MusicService) {}

  ngOnInit(): void {
    this.musicService.getSongs().subscribe({
      next: (data) => {
        this.songs = data;
      },
      error: (err) => {
        console.error('Error loading songs:', err);
      }
    });
  }

  playSong(song:any){
    if(this.currentSong?.filename !== song.filename){
      this.audio.pause();
      this.audio = new Audio(this.baseUrl + song.filename)
      this.playing = true;
    }
    this.currentSong = song;
    this.audio.play();
    this.playing = true;
  }

  pauseSong(){
    this.audio.pause();
    this.playing = false;
  }

  resume(){
    if(this.playing){
      this.pauseSong();
    } else{
      this.audio.play();
      this.playing = true;
    }
  }
}
