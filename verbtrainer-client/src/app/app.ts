import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Capacitor } from '@capacitor/core';
import { ScreenOrientation } from '@capacitor/screen-orientation';
import { TextZoom } from '@capacitor/text-zoom';
import { StatusBar } from '@capacitor/status-bar';


// это корневой компонент
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet></router-outlet>',
})
// 12 12 promise await?
export class AppComponent implements OnInit {
  ngOnInit(): void {
    if (Capacitor.isNativePlatform()) {
      ScreenOrientation.lock({ orientation: 'portrait' });
      // 12 12 app uses their own text size
      TextZoom.set({ value: 1 });
      // 12 12
      StatusBar.setOverlaysWebView({ overlay: true });
    }
  }
}
