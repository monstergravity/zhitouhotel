import 'package:get/get_connect.dart';
import 'package:get/get_state_manager/get_state_manager.dart';
import 'package:newkut/models/model.dart';
import 'package:newkut/repository/song_repo.dart';

class SongListController extends GetxService {
  final SongListRepo songListRepo;

  SongListController({required this.songListRepo});
  List<dynamic> _songList = [];
  List<dynamic> get songList => _songList;

  Future<void> getSongList() async {
    Response response = await songListRepo.getSongList();
    if (response.statusCode == 200) {
      print('got you');
      _songList = [];
      _songList.addAll(Album.fromJson(response.body).songs);
      print(_songList);
      // update();
      //update这里报错
    } else {}
  }
}
