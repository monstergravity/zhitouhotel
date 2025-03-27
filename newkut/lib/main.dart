import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:newkut/controllers/lesson_list.dart';
import 'package:newkut/controllers/song_list.dart';
import 'package:newkut/main_screen.dart';
import 'package:newkut/models/model.dart';
import 'package:newkut/music_page/album_page.dart';
import 'package:newkut/music_page/allalbum_page.dart';
import 'package:newkut/screens/diary.dart';
import 'package:newkut/screens/profile.dart';
import 'package:newkut/screens/song.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({Key? key}) : super(key: key);

  // This widget is the root of your application.
  @override
  Widget build(BuildContext context) {
    // Get.find<SongListController>().getSongList();
    return GetMaterialApp(
      debugShowCheckedModeBanner: false,
      home: HomePage(),
    );
  }
}
