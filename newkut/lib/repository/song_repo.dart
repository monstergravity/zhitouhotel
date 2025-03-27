import 'package:get/get_connect.dart';
import 'package:get/get_state_manager/get_state_manager.dart';
import 'package:newkut/api/api_client.dart';
import 'package:newkut/constants/constants.dart';

class SongListRepo extends GetxService {
  final ApiClient apiClient;
  SongListRepo({required this.apiClient});

  Future<Response> getSongList() async {
    return await apiClient.getData("album-list");
  }
}
