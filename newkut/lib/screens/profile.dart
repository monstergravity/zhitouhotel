import 'package:newkut/json/songs_json.dart';
import 'package:newkut/widget/big_text.dart';
import 'package:newkut/widget/small_text.dart';
import 'package:newkut/widget/theme_color.dart';
import 'package:flutter/material.dart';

class Profile extends StatefulWidget {
  const Profile({Key? key}) : super(key: key);

  get selectedItemColor => null;

  @override
  State<Profile> createState() => _ProfileState();
}

class _ProfileState extends State<Profile> {
  int activeMenu1 = 0;
  int activeMenu2 = 2;
  int pageIndex = 0;
  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: Scaffold(
        // bottomNavigationBar: getNavbar(),
        backgroundColor: Colors.white,
        resizeToAvoidBottomInset: false,
        body: SingleChildScrollView(
          child: Column(
            children: [
              Stack(
                children: [
                  Padding(
                    padding: const EdgeInsets.only(top: 20.0),
                    child: Container(
                      width: 100,
                      height: 100,
                      decoration: BoxDecoration(
                          image: const DecorationImage(
                              image: AssetImage('images/sun.png'),
                              fit: BoxFit.cover),
                          borderRadius: BorderRadius.circular(20)),
                    ),
                  )
                ],
              ),
              Container(
                width: MediaQuery.of(context).size.width * 0.85,
                height: MediaQuery.of(context).size.height * 0.2369,
                decoration: BoxDecoration(
                  gradient: LinearGradient(
                    colors: [
                      primary.withOpacity(1),
                      primarylight.withOpacity(0.9),
                    ],
                    begin: Alignment.bottomLeft,
                    end: Alignment.centerRight,
                  ),
                  color: primary,
                  borderRadius: const BorderRadius.only(
                    topLeft: Radius.circular(10),
                    bottomLeft: Radius.circular(10),
                    bottomRight: Radius.circular(10),
                    topRight: Radius.circular(80),
                  ),
                  boxShadow: [
                    BoxShadow(
                      offset: Offset(10, 10),
                      blurRadius: 20,
                      color: primarylight.withOpacity(0.2),
                    ),
                  ],
                ),
                child: Container(
                  padding: const EdgeInsets.only(left: 20, top: 25, right: 20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Bigtext(
                        text: "冥想笔记 Daily Diary",
                        color: white,
                      ),
                      const SizedBox(
                        height: 5,
                      ),
                      SmallText(
                        text: "一种慢生活方式",
                        color: white,
                        size: 18,
                      ),
                      const SizedBox(
                        height: 35,
                      ),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          SmallText(
                            text: "冥想基础课-什么是冥想？",
                            color: white,
                            size: 16,
                          ),
                          Row(
                            crossAxisAlignment: CrossAxisAlignment.center,
                            children: [
                              Row(
                                children: [
                                  const Icon(
                                    Icons.timer,
                                    size: 26,
                                    color: white,
                                  ),
                                  const SizedBox(
                                    width: 10,
                                  ),
                                  SmallText(
                                    text: "60 分钟",
                                    color: white,
                                    size: 14,
                                  ),
                                ],
                              ),
                              Expanded(child: Container()),
                              const Icon(
                                Icons.play_circle_fill,
                                size: 50,
                                color: white,
                              ),
                            ],
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              ),
              Container(
                height: MediaQuery.of(context).size.height * 0.10,
                width: MediaQuery.of(context).size.width * 0.85,
                margin: const EdgeInsets.only(top: 20),
                // color: black,
                child: Stack(
                  children: [
                    Container(
                      height: MediaQuery.of(context).size.height * 0.335,
                      width: MediaQuery.of(context).size.width,
                      // color: black,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(20),
                        image: const DecorationImage(
                          image: AssetImage('images/cloud_bottom.png'),
                          fit: BoxFit.fitWidth,
                        ),
                      ),
                    ),
                    Container(
                      height: MediaQuery.of(context).size.height * 0.3370,
                      width: MediaQuery.of(context).size.width * 0.85,
                      margin: const EdgeInsets.only(
                          left: 50, right: 125, bottom: 10),
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(20),
                        image: const DecorationImage(
                          image: AssetImage('images/maotouying.png'),
                        ),
                      ),
                    ),
                    Container(
                      height: MediaQuery.of(context).size.height * 0.2370,
                      width: MediaQuery.of(context).size.width * 0.85,
                      margin: const EdgeInsets.only(
                          left: 70, right: 10, bottom: 10),
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(20),
                        image: const DecorationImage(
                          image: AssetImage('images/breath2.png'),
                        ),
                      ),
                    ),
                    Container(
                      height: MediaQuery.of(context).size.height * 0.2370,
                      width: MediaQuery.of(context).size.width * 0.85,
                      margin: const EdgeInsets.only(
                          left: 5, right: 230, bottom: 10),
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(20),
                        image: const DecorationImage(
                          image: AssetImage('images/breath3.png'),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              getBody(),
            ],
          ),
        ),
      ),
    );
  }

  Widget getNavbar() {
    List items = [
      Icons.home,
      Icons.swipe_left_sharp,
      Icons.live_tv,
      Icons.music_note,
      Icons.person_off_outlined
    ];

    int activeTab = 0;
    return Container(
      height: 80,
      decoration: const BoxDecoration(color: black),
      child: Padding(
        padding: const EdgeInsets.only(left: 20, right: 20),
        child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: List.generate(items.length, (index) {
              return IconButton(
                icon: Icon(
                  items[index],
                  color: activeTab == index ? primary : white,
                ),
                onPressed: () {
                  setState(() {
                    activeTab = index;
                  });
                },
              );
            })),
      ),
    );
  }
}

Widget getBody() {
  return SingleChildScrollView(
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.center,
      children: [
        Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            const SizedBox(
              height: 10,
            ),
            SingleChildScrollView(
              scrollDirection: Axis.vertical,
              // 如果想改回横向滑动，改horizontal,下面的column改为row
              child: Padding(
                padding: const EdgeInsets.only(left: 30),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.center,
                  children:
                      List.generate(course.length.toDouble() ~/ 1, (index) {
                    return Padding(
                      padding: const EdgeInsets.only(
                        right: 0,
                        top: 5,
                      ),
                      child: GestureDetector(
                        onTap: () {
                          // Navigator.push(
                          //     context,
                          //     PageTransition(
                          //         alignment: Alignment.bottomCenter,
                          //         child: Player(
                          //           title: course[index]['title'],
                          //           color: course[index]['color'],
                          //           description: course[index]['description'],
                          //           img: course[index]['img'],
                          //           songUrl: course[index]['song_url'],
                          //           duration: course[index]['duration'],
                          //           key: UniqueKey(),
                          //         ),
                          //         type: PageTransitionType.scale));
                        },
                        child: Row(
                          children: [
                            Column(
                              children: [
                                Container(
                                  width: 160,
                                  height: 160,
                                  decoration: BoxDecoration(
                                      image: DecorationImage(
                                          image:
                                              AssetImage(course[index]['img']),
                                          fit: BoxFit.cover),
                                      color: primary,
                                      borderRadius: BorderRadius.circular(10)),
                                ),
                                SizedBox(
                                  height: 10,
                                ),
                                Text(
                                  course[index]['title'],
                                  style: TextStyle(
                                      fontSize: 15,
                                      color: primary,
                                      fontWeight: FontWeight.w600),
                                ),
                                SizedBox(
                                  height: 5,
                                ),
                                Container(
                                  width: 160,
                                  child: Text(
                                    course[index]['description'],
                                    maxLines: 1,
                                    textAlign: TextAlign.center,
                                    style: TextStyle(
                                        fontSize: 12,
                                        color: primary,
                                        fontWeight: FontWeight.w600),
                                  ),
                                ),
                                SizedBox(
                                  height: 10,
                                ),
                              ],
                            ),
                            SizedBox(
                              width: 10,
                            ),
                            Column(
                              children: [
                                Container(
                                  width: 160,
                                  height: 160,
                                  decoration: BoxDecoration(
                                      image: DecorationImage(
                                          image:
                                              AssetImage(course[index]['img']),
                                          fit: BoxFit.cover),
                                      color: primary,
                                      borderRadius: BorderRadius.circular(10)),
                                ),
                                SizedBox(
                                  height: 10,
                                ),
                                Text(
                                  course[index]['title'],
                                  style: TextStyle(
                                      fontSize: 15,
                                      color: primary,
                                      fontWeight: FontWeight.w600),
                                ),
                                SizedBox(
                                  height: 5,
                                ),
                                Container(
                                  width: 160,
                                  child: Text(
                                    course[index]['description'],
                                    maxLines: 1,
                                    textAlign: TextAlign.center,
                                    style: TextStyle(
                                        fontSize: 12,
                                        color: primary,
                                        fontWeight: FontWeight.w600),
                                  ),
                                ),
                                SizedBox(
                                  height: 10,
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                    );
                  }),
                ),
              ),
            ),
          ],
        ),
        SizedBox(
          height: 10,
        ),
      ],
    ),
  );
}
