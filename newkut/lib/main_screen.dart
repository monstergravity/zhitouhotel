import 'package:flutter/material.dart';
import 'package:newkut/screens/community.dart';
import 'package:newkut/screens/diary.dart';
import 'package:newkut/screens/live.dart';
import 'package:newkut/screens/profile.dart';
import 'package:newkut/screens/song.dart';
import 'package:newkut/widget/theme_color.dart';

class HomePage extends StatefulWidget {
  const HomePage({Key? key}) : super(key: key);

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  int pageIndex = 0;
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: getBody(),
      bottomNavigationBar: getFooter(),
    );
  }

  Widget getBody() {
    return IndexedStack(
      index: pageIndex,
      // children: [Home(), Sleep(), LivePage(), Music()],
      children: const [Diary(), Community(), LivePage(), Song(), Profile()],
    );
  }

  Widget getFooter() {
    List items = [
      Icons.home,
      Icons.mood_rounded,
      Icons.live_tv,
      Icons.music_note,
      Icons.person,
    ];
    return Container(
      height: 90,
      width: double.infinity,
      decoration: BoxDecoration(
        color: white,
        border:
            Border(top: BorderSide(width: 1, color: black.withOpacity(0.06))),
      ),
      child: Padding(
        padding:
            const EdgeInsets.only(left: 20, right: 20, bottom: 20, top: 15),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: List.generate(items.length, (index) {
            return InkWell(
              onTap: () {
                setState(() {
                  pageIndex = index;
                });
              },
              child: Column(
                children: [
                  Icon(items[index],
                      size: 30, color: pageIndex == index ? primary : black),
                  const SizedBox(
                    height: 5,
                  ),
                  pageIndex == index
                      ? Container(
                          width: 6,
                          height: 6,
                          decoration: const BoxDecoration(
                              color: primary, shape: BoxShape.circle),
                        )
                      : Container()
                ],
              ),
            );
          }),
        ),
      ),
    );
  }
}
