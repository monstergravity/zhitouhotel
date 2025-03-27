import 'package:flutter/material.dart';
import 'package:newkut/widget/theme_color.dart';
import 'package:newkut/widget/big_text.dart';
import 'package:newkut/widget/icon_and_text_widget.dart';
import 'package:newkut/widget/small_text.dart';

class HomeBody extends StatefulWidget {
  HomeBody({Key? key}) : super(key: key);

  @override
  State<HomeBody> createState() => _HomeBodyState();
}

class _HomeBodyState extends State<HomeBody> {
  PageController pageController = PageController(viewportFraction: 0.85);
  // viewportFraction 控制每个页面可以看到的宽度
  var _currPageValue = 0.0;
  double _scaleFactor = 0.8;

  @override
  void initState() {
    super.initState();
    pageController.addListener(() {
      setState(() {
        _currPageValue = pageController.page!;
      });
    });
  }

  @override
  void dispose() {
    // TODO: implement dispose
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      // color: Colors.black38,
      height: MediaQuery.of(context).size.height / 2.64,
      child: PageView.builder(
          controller: pageController,
          itemCount: 5,
          itemBuilder: (context, position) {
            return _buildPageItem(position);
          }),
    );
  }
}

Widget _buildPageItem(int index) {
  // Matrix4 matrix = new Matrix4.identity();
  // var _currPageValue = 0.0;
  // if (index == _currPageValue.floor()) {
  //   double _scaleFactor = 0.8;
  //   var currScale = 1 - (_currPageValue - index) * (1 - _scaleFactor);
  //   matrix = Matrix4.diagonal3Values(1, currScale, 1);
  // }else if (index== _currPageValue.floor()+1){
  //   var currScale = _scaleFactor + (_currPageValue-index+1)*(1 - _scaleFactor);
  // }
  return Stack(
    children: [
      Container(
        height: 220,
        margin: EdgeInsets.only(left: 10, right: 10),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(30),
          color: index.isEven ? Color(0xFF5f5f5f) : Color(0xff5F65BF),
          image: DecorationImage(
            fit: BoxFit.cover,
            image: AssetImage("images/medione.png"),
          ),
        ),
      ),
      Align(
        alignment: Alignment.bottomCenter,
        child: Container(
          height: 120,
          margin: EdgeInsets.only(left: 30, right: 30, bottom: 30),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(20),
            color: Colors.white,
            boxShadow: [
              BoxShadow(
                color: Color(0xFFe8e8e8),
                blurRadius: 5.0,
                offset: Offset(0, 5),
              ),
              BoxShadow(
                color: Colors.white,
                offset: Offset(5, 0),
              ),
            ],
          ),
          child: Container(
            padding: EdgeInsets.only(top: 15, left: 15, right: 15),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Bigtext(text: "Meditation live"),
                SizedBox(
                  height: 10,
                ),
                Row(
                  children: [
                    Wrap(
                      children: List.generate(
                        5,
                        (index) => const Icon(
                          Icons.star,
                          color: primary,
                          size: 15,
                        ),
                      ),
                    ),
                    SizedBox(
                      width: 10,
                    ),
                    SmallText(text: "4.8"),
                    SizedBox(
                      width: 10,
                    ),
                    SmallText(text: '125,040人 收听'),
                  ],
                ),
                SizedBox(
                  height: 20,
                ),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    IconAndTextWidget(
                        icon: Icons.circle_sharp,
                        text: '正念冥想',
                        color: grey,
                        iconColor: primary),
                    // SizedBox(
                    //   width: 20,
                    // ),
                    IconAndTextWidget(
                        icon: Icons.date_range,
                        text: '4月20日',
                        color: grey,
                        iconColor: red),
                    IconAndTextWidget(
                        icon: Icons.access_time_filled_rounded,
                        text: '30 分钟',
                        color: grey,
                        iconColor: Colors.green),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    ],
  );
}
