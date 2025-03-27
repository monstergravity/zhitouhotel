import 'package:audioplayers/audioplayers.dart';
import 'package:newkut/login/login.dart';
import 'package:flutter/material.dart';
import 'package:newkut/widget/theme_color.dart';

class Player extends StatefulWidget {
  final String title;
  final String description;
  final String img;
  final String songUrl;

  Player({
    required Key key,
    required this.title,
    required this.description,
    required this.img,
    required this.songUrl,
  });

  @override
  State<Player> createState() => _PlayerState();
}

class _PlayerState extends State<Player> {
  bool isPlaying = false;
  bool isFavorite = true;
  bool isRepeat = false;
  Color color = Colors.white.withOpacity(0.8);
  IconData btnIcon = Icons.play_arrow;

  final AudioPlayer _audioPlayer = AudioPlayer();

  Duration duration = const Duration();
  Duration position = const Duration();

  @override
  void initState() {
    super.initState();

    _audioPlayer.onPlayerStateChanged.listen((event) {
      if (event == AudioPlayerState.PLAYING) {
        isPlaying = true;
      } else {
        isPlaying = false;
      }
      setState(() {});
    });
    _audioPlayer.onDurationChanged.listen((event) {
      setState(() {
        duration = event;
      });
    });

    _audioPlayer.onPlayerCompletion.listen((event) {
      setState(() {
        position = const Duration(seconds: 0);
        if (isRepeat == true) {
          isPlaying = true;
        } else {
          isPlaying = false;
          isRepeat = false;
        }
      });
    });

    _audioPlayer.onAudioPositionChanged.listen((event) {
      setState(() {
        position = event;
      });
    });
  }

  _playMusic(String url) async {
    await _audioPlayer.play(url);
    setState(() {});
  }

  _pauseMusic(String url) async {
    await _audioPlayer.pause();
    setState(() {});
  }

//退出后声音播放消失
  // @override
  // void dispose() {
  //   // TODO: implement dispose

  //   super.dispose();
  //   _audioPlayer.release();
  //   _audioPlayer.dispose();
  // }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: black,
      appBar: AppBar(
        backgroundColor: black,
        elevation: 0,
        leading: IconButton(
          onPressed: () {
            _audioPlayer.stop();
            Navigator.of(context).pop();
          },
          icon: const Icon(
            Icons.arrow_back_ios,
            color: white,
          ),
        ),
        actions: const [
          IconButton(
              icon: Icon(
                Icons.more_vert,
                color: white,
              ),
              onPressed: null)
        ],
      ),
      body: getBody(),
    );
  }

  Widget getBody() {
    var size = MediaQuery.of(context).size;
    return SingleChildScrollView(
      child: Column(
        children: [
          Stack(
            children: [
              Padding(
                padding: const EdgeInsets.only(left: 30, right: 30, top: 20),
                child: Container(
                  width: size.width - 100,
                  height: size.width - 100,
                  decoration: BoxDecoration(boxShadow: const [
                    BoxShadow(
                        color: Colors.black45,
                        blurRadius: 50,
                        spreadRadius: 5,
                        offset: Offset(-10, 40))
                  ], borderRadius: BorderRadius.circular(20)),
                ),
              ),
              Padding(
                padding: const EdgeInsets.only(left: 30, right: 30, top: 20),
                child: Container(
                  width: size.width - 60,
                  height: size.width - 60,
                  decoration: BoxDecoration(
                      image: DecorationImage(
                          image: NetworkImage(widget.img), fit: BoxFit.cover),
                      borderRadius: BorderRadius.circular(20)),
                ),
              )
            ],
          ),
          const SizedBox(
            height: 20,
          ),
          Padding(
            padding: const EdgeInsets.only(left: 10, right: 10),
            child: SizedBox(
              width: size.width - 80,
              height: 70,
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  const Icon(
                    Icons.add_task,
                    color: white,
                  ),
                  Column(
                    mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                    children: [
                      Text(
                        widget.title,
                        style: const TextStyle(
                            fontSize: 18,
                            color: white,
                            fontWeight: FontWeight.bold),
                      ),
                      SizedBox(
                        width: 260,
                        child: Text(
                          widget.description,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          textAlign: TextAlign.center,
                          style: TextStyle(
                              fontSize: 15, color: white.withOpacity(0.8)),
                        ),
                      )
                    ],
                  ),
                  InkWell(
                    onTap: () {
                      Navigator.push(context,
                          MaterialPageRoute(builder: (context) => Login()));
                    },
                    child: const Icon(
                      Icons.favorite,
                      color: white,
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(
            height: 10,
          ),
          Directionality(textDirection: TextDirection.ltr, child: slider()),
          const SizedBox(
            height: 20,
          ),
          Padding(
            padding: const EdgeInsets.only(left: 30, right: 30),
            child: Directionality(
              textDirection: TextDirection.ltr,
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    position.toString().split(".")[0],
                    // "${position.inHours}:${position.inMinutes}:${position.inSeconds.remainder(60)}",
                    style: TextStyle(color: white.withOpacity(0.5)),
                  ),
                  Text(
                    // duration.inSeconds.toString(),
                    duration.toString().split(".")[0],
                    // "${duration.inHours}:${duration.inMinutes}:${duration.inSeconds.remainder(60)}",

                    // widget.duration,
                    //现在显示的是秒，如何调整成分，秒
                    style: TextStyle(color: white.withOpacity(0.5)),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(
            height: 25,
          ),
          Padding(
            padding: const EdgeInsets.only(left: 20, right: 20),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                IconButton(
                    icon: Icon(
                      Icons.shuffle,
                      color: white.withOpacity(0.8),
                      size: 25,
                    ),
                    onPressed: null),
                IconButton(
                    icon: Icon(
                      Icons.skip_previous,
                      color: white.withOpacity(0.8),
                      size: 30,
                    ),
                    onPressed: () {
                      _audioPlayer.seek(position - const Duration(seconds: 15));
                      // _audioPlayer.setPlaybackRate(playbackRate: 0.8);
                      //上面一行code可以减慢播放速度 0.8倍
                    }),
                IconButton(
                    iconSize: 60,
                    icon: Container(
                      decoration: const BoxDecoration(
                          shape: BoxShape.circle, color: primary),
                      child: Center(
                        child: Icon(
                          isPlaying ? Icons.pause_sharp : Icons.play_arrow,
                          size: 36,
                          color: white,
                        ),
                      ),
                    ),
                    onPressed: () {
                      if (isPlaying) {
                        _pauseMusic(widget.songUrl);
                        setState(() {
                          isPlaying = false;
                        });
                      } else {
                        _playMusic(widget.songUrl);
                        setState(() {
                          isPlaying = true;
                        });
                      }
                    }),
                IconButton(
                    icon: Icon(
                      Icons.skip_next,
                      color: white.withOpacity(0.8),
                      size: 30,
                    ),
                    onPressed: () {
                      setState(() {});
                      _audioPlayer.seek(position + const Duration(seconds: 10));
                      // _audioPlayer.setPlaybackRate(playbackRate: 1.2);
                      // 上面一行code 可以加速播放 1.2倍
                    }),
                IconButton(
                  icon: Icon(
                    Icons.repeat,
                    color: color,
                    size: 25,
                  ),
                  onPressed: () {
                    if (isRepeat == false) {
                      _audioPlayer.setReleaseMode(ReleaseMode.LOOP);
                      setState(() {
                        isRepeat = true;
                        color = primary;
                      });
                    } else if (isRepeat == true) {
                      _audioPlayer.setReleaseMode(ReleaseMode.RELEASE);
                      color = white.withOpacity(0.8);
                      isRepeat = false;
                    }
                  },
                )
              ],
            ),
          ),
          const SizedBox(
            height: 25,
          ),
        ],
      ),
    );
  }

  Widget slider() {
    return Slider(
        activeColor: primary,
        value: position.inSeconds.toDouble(),
        min: 0.0,
        max: duration.inSeconds.toDouble(),
        onChanged: (double value) {
          setState(() {
            changeToSecond(value.toInt());
            value = value;
          });
        });
  }

  void changeToSecond(int second) {
    Duration newDuration = Duration(seconds: second);
    _audioPlayer.seek(newDuration);
  }
}
