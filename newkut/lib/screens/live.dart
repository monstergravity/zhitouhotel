import 'package:newkut/json/live_course.dart';
import 'package:newkut/widget/live_card.dart';
import 'package:flutter/material.dart';
import 'package:newkut/widget/home_body.dart';
import 'package:newkut/widget/theme_color.dart';
import 'package:newkut/widget/big_text.dart';
import 'package:newkut/widget/small_text.dart';

class LivePage extends StatefulWidget {
  const LivePage({Key? key}) : super(key: key);

  @override
  State<LivePage> createState() => _LivePageState();
}

class _LivePageState extends State<LivePage> {
  final DairyUpdates dairyUpdater = DairyUpdates();
  // ignore: non_constant_identifier_names
  List _Updates = [];

  @override
  initState() {
    super.initState();
    _Updates = dairyUpdater.getUpdates();
  }

  void postComment(int postId, String comment, String author) {
    setState(() {
      _Updates = dairyUpdater.addComment(postId, comment, author);
      // print(_Updates);
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Padding(
        padding: const EdgeInsets.only(top: 40.0),
        child: Column(
          children: [
            Container(
              margin: const EdgeInsets.only(bottom: 20),
              padding: const EdgeInsets.only(left: 20, right: 20),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    children: [
                      Bigtext(
                        text: '早上好',
                      ),
                      SmallText(text: '18018668010', size: 18),
                    ],
                  ),
                  Center(
                    child: Container(
                      width: 45,
                      height: 45,
                      child: const Icon(Icons.search, color: white),
                      decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(15),
                          color: primary),
                    ),
                  )
                ],
              ),
            ),
            HomeBody(),
            Container(
              height: 300,
              child: GridView.builder(
                padding: const EdgeInsets.all(8),
                itemCount: _Updates.length,
                scrollDirection: Axis.vertical,
                gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                  // childAspectRatio: 90 / 90,
                  crossAxisCount: 2,
                ),
                itemBuilder: (context, index) {
                  return LiveCard(
                    id: _Updates[index]["id"],
                    author: _Updates[index]["author"],
                    image: _Updates[index]["image"],
                    content: _Updates[index]["content"],
                    authorImage: _Updates[index]["authorImage"],
                    comments: _Updates[index]["comments"],
                    postComment: postComment,
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}
