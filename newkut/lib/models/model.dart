class Course {
  int? id;
  String? name;
  String? coverImage;
  String? description;
  late List<Lessons> _lessons;

  List<Lessons> get lessons => _lessons;

  Course(
      {required id,
      required name,
      required coverImage,
      required description,
      required lessons});

  Course.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    coverImage = json['cover_image'];
    description = json['description'];
    if (json['lessons'] != null) {
      _lessons = <Lessons>[];
      json['lessons'].forEach((v) {
        _lessons.add(Lessons.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = new Map<String, dynamic>();
    data['id'] = id;
    data['name'] = name;
    data['cover_image'] = coverImage;
    data['description'] = description;
    if (_lessons != null) {
      data['lessons'] = _lessons.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class Lessons {
  int? id;
  String? course;
  String? name;
  String? description;
  String? lessonUrl;
  String? image;
  String? lessonDuaration;

  Lessons(
      {required id,
      required course,
      required name,
      required description,
      required lessonUrl,
      required image,
      required lessonDuaration});

  Lessons.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    course = json['course'];
    name = json['name'];
    description = json['description'];
    lessonUrl = json['lesson_url'];
    image = json['image'];
    lessonDuaration = json['lesson_duaration'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = new Map<String, dynamic>();
    data['id'] = id;
    data['course'] = course;
    data['name'] = name;
    data['description'] = description;
    data['lesson_url'] = lessonUrl;
    data['image'] = image;
    data['lesson_duaration'] = lessonDuaration;
    return data;
  }
}

//album model
class Album {
  int? id;
  String? name;
  String? coverImage;
  String? description;
  late List<Songs> _songs;

  List<Songs> get songs => _songs;

  Album(
      {required id,
      required name,
      required coverImage,
      required description,
      required songs});

  Album.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    coverImage = json['cover_image'];
    description = json['description'];
    if (json['songs'] != null) {
      _songs = <Songs>[];
      json['songs'].forEach((v) {
        _songs.add(new Songs.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = new Map<String, dynamic>();
    data['id'] = id;
    data['name'] = name;
    data['cover_image'] = coverImage;
    data['description'] = description;
    if (_songs != null) {
      data['songs'] = _songs.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class Songs {
  int? id;
  String? artist;
  String? album;
  String? name;
  String? description;
  String? songUrl;
  String? image;
  String? songType;

  Songs(
      {required id,
      required artist,
      required album,
      required name,
      required description,
      required songUrl,
      required image,
      required songType});

  Songs.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    artist = json['artist'];
    album = json['album'];
    name = json['name'];
    description = json['description'];
    songUrl = json['song_url'];
    image = json['image'];
    songType = json['song_type'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = new Map<String, dynamic>();
    data['id'] = id;
    data['artist'] = artist;
    data['album'] = album;
    data['name'] = name;
    data['description'] = description;
    data['song_url'] = songUrl;
    data['image'] = image;
    data['song_type'] = songType;
    return data;
  }
}
