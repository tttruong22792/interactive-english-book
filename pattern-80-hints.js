/* Sentence-specific grammar guidance for round 1. */
(function (w) {
  "use strict";
  w.PATTERN80_HINTS = Object.freeze([
  {
    "n": 1,
    "title": "Hỏi ai một việc",
    "rule": "Ask có thể đi với hai thành phần. Người nghe đứng trước điều bạn muốn hỏi.",
    "formulas": [
      "I’d like to + động từ",
      "ask + người + điều muốn hỏi"
    ],
    "context": "Bạn muốn hỏi ai và hỏi điều gì? Sau ask, đặt “bạn” trước, rồi mới đến something.",
    "pitfall": "Trong ý “hỏi bạn một việc”, đặt you ngay sau ask. Ask for lại mang nghĩa xin hoặc yêu cầu thứ gì."
  },
  {
    "n": 2,
    "title": "Gọi điện cho ai",
    "rule": "Khi nói đã có dự định, dùng be going to. Người nhận cuộc gọi đứng ngay sau call.",
    "formulas": [
      "I am going to + động từ",
      "call + người nhận cuộc gọi"
    ],
    "context": "Người nhận cuộc gọi là “anh ấy”. Sau call, dùng him. “Gọi cho” chỉ cần call rồi đến tên hoặc đại từ.",
    "pitfall": "“Cho anh ấy” ở đây chỉ cần him. Thêm to sau call sẽ làm sai cách diễn đạt ý gọi điện."
  },
  {
    "n": 3,
    "title": "Muốn học một ngôn ngữ",
    "rule": "Want diễn tả mong muốn. Động từ sau to cho biết bạn muốn làm việc gì.",
    "formulas": [
      "want to + hành động",
      "learn + tên ngôn ngữ"
    ],
    "context": "Việc bạn muốn làm là học, nên sau to cần một động từ. Tên ngôn ngữ English đứng ngay sau learn và viết hoa chữ E.",
    "pitfall": "Viết hoa English kể cả khi từ này nằm cuối câu. Dùng learn để thể hiện hành động học."
  },
  {
    "n": 4,
    "title": "Dành nhiều thời gian hơn cho gia đình",
    "rule": "Spend đi với lượng thời gian. With cho biết ai cùng tham gia.",
    "formulas": [
      "plan to + hành động dự định",
      "spend + lượng thời gian + with + người"
    ],
    "context": "“Dành thời gian” dùng spend time. Chèn more trước time để nói “nhiều hơn”, rồi thêm with để nói bạn dành thời gian cùng ai.",
    "pitfall": "Đặt more trước time. “Cùng gia đình tôi” dùng with my family."
  },
  {
    "n": 5,
    "title": "Mong sớm nhận được tin",
    "rule": "Hear from diễn đạt việc nhận được lời nhắn, thư hoặc cuộc gọi của ai đó.",
    "formulas": [
      "hope to + động từ",
      "hear from + người gửi tin"
    ],
    "context": "Bạn đang chờ tin từ người kia. Dùng hear from để diễn đạt “nhận tin từ”, rồi đặt soon ở cuối câu.",
    "pitfall": "Hear you là nghe được tiếng bạn. Khi mong nhận tin, cần from trước you."
  },
  {
    "n": 6,
    "title": "Mời ai uống cà phê",
    "rule": "Lời mời ở đây hướng đến hành động uống. Have mang nghĩa dùng đồ ăn hoặc thức uống.",
    "formulas": [
      "Would you like to + động từ …?",
      "have some + đồ uống"
    ],
    "context": "Bạn mời người kia uống cà phê. Trong lời mời, have some coffee nghe tự nhiên. Nhớ giữ dấu hỏi ở cuối.",
    "pitfall": "Trong lời mời, some coffee rất tự nhiên dù đây là câu hỏi. Coffee ở đây chỉ thức uống nói chung."
  },
  {
    "n": 7,
    "title": "Rủ ai nghỉ một chút",
    "rule": "Take a break là một cụm. Break ở đây là danh từ chỉ một lần nghỉ.",
    "formulas": [
      "Do you want to + hành động …?",
      "take + a + break"
    ],
    "context": "“Hãy nghỉ một chút” gợi đến cụm take a break. Khi biến thành lời rủ, giữ take ở dạng nguyên mẫu.",
    "pitfall": "Dễ quên a khi dịch từ “nghỉ một chút”. Đừng nhầm break với brake nghĩa là phanh."
  },
  {
    "n": 8,
    "title": "Chọn ở nhà tối nay",
    "rule": "Would rather diễn đạt lựa chọn mà người nói thích hơn. Động từ tiếp theo giữ nguyên dạng.",
    "formulas": [
      "I’d rather + động từ",
      "stay home + thời gian"
    ],
    "context": "Chọn ở nhà tối nay. Sau rather, đặt ngay động từ stay. Với stay home, bạn có thể nối thẳng tonight để nói thời gian.",
    "pitfall": "Trong câu này, tránh thêm to trước stay. Tonight đã có nghĩa “tối nay” nên không cần thêm at."
  },
  {
    "n": 9,
    "title": "Mong chờ được gặp ai",
    "rule": "Trong look forward to, to là giới từ. Khi mong chờ một hành động, dùng dạng -ing.",
    "formulas": [
      "look forward to + danh từ",
      "look forward to + động từ dạng -ing"
    ],
    "context": "Người bạn mong được gặp là “bạn”. Sau look forward to, đổi see thành seeing rồi thêm người bạn muốn gặp.",
    "pitfall": "Khi nói về việc gặp, dùng seeing. See sau to phù hợp với hope to see, nhưng cấu trúc ở đây khác."
  },
  {
    "n": 10,
    "title": "Hoàn thành điều đã bắt đầu",
    "rule": "What có thể mở đầu cụm mang nghĩa “điều mà”. Cả cụm làm đối tượng của finish.",
    "formulas": [
      "intend to + việc định làm",
      "finish + what + chủ ngữ + đã làm"
    ],
    "context": "Bạn định hoàn thành cái gì? “Những gì tôi đã bắt đầu” có thể gói trong what I started. Đặt cả cụm sau finish.",
    "pitfall": "“Những gì tôi đã bắt đầu” đã có nghĩa đầy đủ với what I started. Thêm it sau started sẽ lặp đối tượng."
  },
  {
    "n": 11,
    "title": "Làm cho xong một việc",
    "rule": "Get đi cùng đối tượng và done để nhấn mạnh kết quả hoàn thành.",
    "formulas": [
      "need to + hành động",
      "get + việc cần làm + done"
    ],
    "context": "Bạn cần làm xong việc này trong hôm nay. Với get … done, đặt this vào giữa, rồi thêm today cuối câu.",
    "pitfall": "This chỉ việc cần hoàn thành. Đặt this giữa get và done, rồi mới thêm mốc today."
  },
  {
    "n": 12,
    "title": "Xem lại trước khi gửi",
    "rule": "Go over nghĩa là rà soát. Khi cùng một người thực hiện cả hai việc, sau before có thể dùng dạng -ing.",
    "formulas": [
      "go over + tài liệu",
      "before + động từ dạng -ing + đối tượng"
    ],
    "context": "Bạn cần xem lại báo cáo trước khi gửi. “Xem lại” là go over. Sau before, đổi send thành sending và dùng it để nhắc lại báo cáo.",
    "pitfall": "Trong sending it, it thay cho bản báo cáo. To the customer cho biết người nhận."
  },
  {
    "n": 13,
    "title": "Xem kỹ hơn một báo cáo",
    "rule": "Look là danh từ trong take a look. Closer bổ nghĩa cho look để gợi ý xem kỹ hơn.",
    "formulas": [
      "Let me + động từ",
      "take a closer look at + thứ cần xem"
    ],
    "context": "Bạn muốn xem kỹ hơn bản báo cáo. Hãy thử cụm take a closer look. Dùng at để nối cụm này với thứ bạn muốn xem.",
    "pitfall": "Giữ a trước closer look và at trước tên tài liệu. Hai từ ngắn này rất dễ bị bỏ qua."
  },
  {
    "n": 14,
    "title": "Rủ nhau xem lại kế hoạch",
    "rule": "Let’s rủ cả người nói lẫn người nghe làm một việc. Go over mang nghĩa xem lại từng phần.",
    "formulas": [
      "Let’s + động từ",
      "go over + nội dung + together"
    ],
    "context": "Bạn rủ người kia cùng xem lại kế hoạch. Sau lời rủ, dùng go over cho “xem lại” và đặt together ở cuối.",
    "pitfall": "Let’s đã bao gồm “chúng ta”. Sau đó chuyển thẳng sang go. Together nhấn mạnh hai bên cùng xem."
  },
  {
    "n": 15,
    "title": "Khuyên ai nghỉ ngơi",
    "rule": "Should đưa ra lời khuyên. Trong get some rest, rest chỉ sự nghỉ ngơi nói chung.",
    "formulas": [
      "should + động từ",
      "get some + danh từ không đếm được"
    ],
    "context": "Bạn khuyên người kia nghỉ ngơi. Hãy nghĩ đến cụm get some rest. Trong cụm này rest không cần thêm s.",
    "pitfall": "Với nghĩa này, dùng some rest. Some rests gợi các quãng nghỉ riêng lẻ và lệch ý câu."
  },
  {
    "n": 16,
    "title": "Nhớ làm việc sắp tới",
    "rule": "Remember to diễn đạt việc cần nhớ làm. Remember đi với dạng -ing lại nói về ký ức của việc đã làm.",
    "formulas": [
      "remember to + việc cần làm",
      "remember + động từ dạng -ing = nhớ đã làm"
    ],
    "context": "Hộ chiếu của bạn sắp cần gia hạn. Dùng renew cho “gia hạn”. Vì đây là việc cần nhớ làm, sau remember dùng to rồi mới đến động từ.",
    "pitfall": "Việc gia hạn vẫn còn ở phía trước. Dùng to renew để tránh diễn đạt thành “nhớ mình đã gia hạn”."
  },
  {
    "n": 17,
    "title": "Kiểm tra hệ thống trước khi bắt đầu",
    "rule": "It đứng đầu khi đánh giá một việc là cần thiết. Sau necessary, dùng to để dẫn vào việc đó.",
    "formulas": [
      "It’s necessary to + việc cần làm",
      "before + động từ dạng -ing"
    ],
    "context": "Việc cần làm là kiểm tra hệ thống. Dùng check the system. Ở phần “trước khi bắt đầu”, sau before hãy thử dạng -ing của start.",
    "pitfall": "Đặt the trước system khi hai bên đã biết hệ thống nào. Sau before dùng starting nếu lược chủ ngữ."
  },
  {
    "n": 18,
    "title": "Rủ cả nhóm bắt đầu",
    "rule": "Shall we mở một lời đề nghị cho cả nhóm. Get started là cụm tự nhiên khi bắt đầu một buổi làm việc.",
    "formulas": [
      "Shall we + động từ …?",
      "get + started"
    ],
    "context": "Bạn rủ cả nhóm bắt đầu. Chọn we làm chủ ngữ. Cụm “bắt tay vào làm” ở đây là get started.",
    "pitfall": "Sau shall we dùng get. Trong cụm này, từ thứ hai là started dù lời đề nghị nói về hiện tại."
  },
  {
    "n": 19,
    "title": "Đề nghị mai bàn kỹ hơn",
    "rule": "Talk over nghĩa là bàn kỹ một việc. Khi đối tượng là đại từ, đặt nó giữa hai phần của cụm.",
    "formulas": [
      "Why don’t we + hành động …?",
      "talk + đại từ + over"
    ],
    "context": "Việc cần bàn bạc được thay bằng it. Trong cụm talk … over, đặt it vào giữa và để tomorrow ở cuối.",
    "pitfall": "Với it, viết talk it over. Tomorrow ở cuối cho biết khi nào hai người sẽ bàn."
  },
  {
    "n": 20,
    "title": "Khuyên đi ngay để kịp tàu",
    "rule": "Had better diễn đạt lời khuyên có hậu quả cụ thể. Or nối sang điều sẽ xảy ra nếu chậm trễ.",
    "formulas": [
      "You’d better + hành động",
      "or + người + will + hậu quả"
    ],
    "context": "Bạn khuyên người kia đi ngay. Dùng now ở vế đầu, rồi nối bằng or để nói hậu quả. “Lỡ tàu” dùng miss the train.",
    "pitfall": "’d trong you’d better là had. Sau better dùng leave trực tiếp. “Lỡ tàu” là miss the train."
  },
  {
    "n": 21,
    "title": "Xin phép hỏi nhanh",
    "rule": "Can I mở lời xin phép. Với ask, người được hỏi có thể đứng trước nội dung câu hỏi.",
    "formulas": [
      "Can I + động từ …?",
      "ask + người + a quick question"
    ],
    "context": "Bạn xin hỏi một câu ngắn. Sau ask đặt người được hỏi, rồi mới đến a quick question. Nhớ a vì question ở số ít.",
    "pitfall": "Quick bổ nghĩa cho question nên đứng ngay trước danh từ. Thêm a vì đây là một câu hỏi."
  },
  {
    "n": 22,
    "title": "Nhờ giúp một tay",
    "rule": "Give someone a hand là cách nhờ giúp trong hội thoại. With giới thiệu việc cần giúp.",
    "formulas": [
      "Could you + động từ …?",
      "give + người + a hand with + việc"
    ],
    "context": "Bạn nhờ giúp việc đang làm. “Giúp tôi một tay” là give me a hand. Dùng with để nối với this.",
    "pitfall": "Đặt me ngay sau give. Với “việc này”, dùng with this để chỉ việc bạn đang nhờ."
  },
  {
    "n": 23,
    "title": "Xin phép đi vào",
    "rule": "May I là lời xin phép lịch sự. Come in diễn tả việc đi vào nơi người nghe đang ở.",
    "formulas": [
      "May I + động từ …?",
      "come in = đi vào phía người nghe"
    ],
    "context": "Bạn đứng ngoài và xin phép đi vào. Dùng I làm chủ ngữ. Nhìn từ phía người trong phòng, hành động là come in.",
    "pitfall": "Sau may dùng come nguyên mẫu. In tự diễn đạt hướng đi vào khi đứng ở cửa."
  },
  {
    "n": 24,
    "title": "Hỏi có thể đổi lịch không",
    "rule": "Is it possible to hỏi một việc có khả thi hay không. Reschedule tự mang nghĩa đổi lịch.",
    "formulas": [
      "Is it possible to + hành động …?",
      "reschedule + sự kiện hoặc cuộc hẹn"
    ],
    "context": "Bạn muốn đổi lịch một cuộc họp đã có. Một động từ reschedule diễn đạt cả ý “xếp lại lịch”. “Cuộc họp của chúng ta” dùng our meeting.",
    "pitfall": "Dùng our trước meeting để nói đây là cuộc họp chung. Our meeting không cần thêm the."
  },
  {
    "n": 25,
    "title": "Đảm nhận một phần dự án",
    "rule": "Handle là động từ chỉ khả năng xử lý. Of thể hiện quan hệ giữa một phần và toàn bộ dự án.",
    "formulas": [
      "can + động từ",
      "this part of + toàn bộ"
    ],
    "context": "Bạn nói mình có thể đảm nhận một phần dự án. Handle mang nghĩa “xử lý được”. Nối this part với the project bằng of.",
    "pitfall": "Sau can dùng handle nguyên mẫu. Giữ of giữa part và the project."
  },
  {
    "n": 26,
    "title": "Báo mình không đến dự được",
    "rule": "Make it có nghĩa là đến dự được. Khi nêu sự kiện cụ thể, nối bằng to.",
    "formulas": [
      "can’t + động từ",
      "make it to + sự kiện"
    ],
    "context": "Ý là bạn không thể đến dự cuộc họp. Cụm make it to diễn đạt “đến dự được”. Giữ it trước to.",
    "pitfall": "It là phần cố định trong make it to. Bỏ it sẽ làm make the meeting dễ được hiểu theo nghĩa khác."
  },
  {
    "n": 27,
    "title": "Hỏi khả năng tham gia ngày mai",
    "rule": "Will đi với be able to khi hỏi người kia có thể thu xếp một việc trong tương lai hay không.",
    "formulas": [
      "Will + người + be able to + động từ …?",
      "join + người hoặc nhóm"
    ],
    "context": "Bạn hỏi ngày mai người kia có tham gia cùng nhóm được không. Sau join dùng us trực tiếp. Đặt tomorrow ở cuối câu hỏi.",
    "pitfall": "Tránh ghép will can. Khi nói tham gia cùng chúng tôi, đặt us ngay sau join."
  },
  {
    "n": 28,
    "title": "Nhờ người khác đóng cửa sổ",
    "rule": "Với would you mind, hành động người nghe được nhờ làm ở dạng -ing.",
    "formulas": [
      "Would you mind + hành động dạng -ing …?",
      "close → closing"
    ],
    "context": "Bạn nhờ người nghe đóng cửa sổ. Người thực hiện là người nghe, nên sau mind dùng closing rồi mới đến the window.",
    "pitfall": "Close bỏ e cuối trước khi thêm -ing. Người đóng cửa sổ trong câu này là người nghe."
  },
  {
    "n": 29,
    "title": "Xin phép ngồi ở đây",
    "rule": "Sau mind if là một mệnh đề. Chủ ngữ trong mệnh đề đó cho biết ai sẽ ngồi.",
    "formulas": [
      "Do you mind if + người + hành động …?",
      "I + động từ + nơi chốn"
    ],
    "context": "Bạn xin phép tự ngồi ở đây. Người ngồi là I. Sau if dùng thứ tự câu kể, rồi đặt here sau động từ sit.",
    "pitfall": "Dùng I sau if vì chính bạn xin ngồi. Would you mind sitting …? lại nhờ người kia ngồi."
  },
  {
    "n": 30,
    "title": "Nhắc nhớ khóa cửa",
    "rule": "Make sure to nhắc ai đó bảo đảm một việc được thực hiện. Việc cần làm ở đây là khóa cửa.",
    "formulas": [
      "Please make sure to + hành động",
      "lock + vật cần khóa"
    ],
    "context": "Bạn nhắc người kia nhớ khóa cửa. Lock là động từ “khóa”, còn the door là thứ cần khóa. Sau make sure to dùng động từ nguyên mẫu.",
    "pitfall": "Lock the door là hành động khóa cửa. The door is locked tả trạng thái cửa đã khóa."
  },
  {
    "n": 31,
    "title": "Hỏi có để quên chìa khóa không",
    "rule": "Did mang dấu hiệu quá khứ. Leave something somewhere diễn đạt việc để thứ gì ở đâu.",
    "formulas": [
      "Did I + động từ nguyên mẫu …?",
      "leave + đồ vật + nơi chốn"
    ],
    "context": "Bạn tự hỏi mình có để quên chìa khóa trong xe không. Did đã mang nghĩa quá khứ, nên dùng leave. Với “trong xe”, dùng in.",
    "pitfall": "Dùng leave sau did. Trong the car, cần in để chỉ chìa khóa nằm bên trong xe."
  },
  {
    "n": 32,
    "title": "Hỏi thăm một ngày đã qua",
    "rule": "How đi với be để hỏi một trải nghiệm diễn ra thế nào. Động từ be theo danh từ day.",
    "formulas": [
      "How was + một trải nghiệm số ít?",
      "How were + nhiều trải nghiệm?"
    ],
    "context": "Bạn hỏi thăm một ngày đã qua. Day ở số ít nên chọn was. “Ngày của bạn” cần cả your và day.",
    "pitfall": "Your có nghĩa “của bạn”. Từ quyết định was là day số ít, dù người được hỏi là you."
  },
  {
    "n": 33,
    "title": "Đề nghị giúp một việc",
    "rule": "Anything chỉ một việc bất kỳ. Mệnh đề theo sau nói rõ đó là việc người nói có thể làm.",
    "formulas": [
      "Is there anything + người + can do …?",
      "to + động từ chỉ mục đích"
    ],
    "context": "Bạn muốn hỏi có việc gì mình làm được để giúp không. Sau anything, thêm I can do để nói “mà tôi có thể làm”, rồi mới nêu mục đích.",
    "pitfall": "Trong I can do, I là người giúp. Cụm to help phía sau nói mục đích của hành động đó."
  },
  {
    "n": 34,
    "title": "Hỏi còn chỗ trống không",
    "rule": "There are đi với danh từ số nhiều. Available có thể đứng sau seats để chỉ chỗ còn trống.",
    "formulas": [
      "Are there any + danh từ số nhiều …?",
      "seats + available"
    ],
    "context": "Bạn hỏi còn chỗ ngồi nào trống không. Dùng seats ở số nhiều, chọn are khi mở câu và đặt available sau seats.",
    "pitfall": "Với một chỗ ngồi dùng Is there a seat …? Khi hỏi any seats, đổi is thành are."
  },
  {
    "n": 35,
    "title": "Hỏi đã sẵn sàng đi chưa",
    "rule": "Ready là tính từ, cần be. To phía sau dẫn vào hành động người nghe chuẩn bị thực hiện.",
    "formulas": [
      "Are you ready + to + động từ …?",
      "ready for + danh từ"
    ],
    "context": "Bạn hỏi người kia đã sẵn sàng rời đi chưa. Ready là tính từ nên câu hỏi mở bằng are. Thêm to trước động từ leave.",
    "pitfall": "Leave là động từ nên dùng to leave. For phù hợp trước danh từ, như ready for the trip."
  },
  {
    "n": 36,
    "title": "Hỏi thích loại đồ ăn nào",
    "rule": "What kind of đi cùng danh từ để hỏi về loại. Cụm đó đứng trước phần câu hỏi với do.",
    "formulas": [
      "What kind of + danh từ …?",
      "do + người + động từ …?"
    ],
    "context": "Bạn muốn biết người kia thích loại thức ăn nào. Đặt what kind of food lên đầu, rồi hỏi về sở thích bằng do you like.",
    "pitfall": "“Đồ ăn” là food. Giữ of giữa kind và food. Do đứng sau toàn bộ cụm hỏi về loại."
  },
  {
    "n": 37,
    "title": "Hỏi trải nghiệm từng đến Nhật",
    "rule": "Hiện tại hoàn thành phù hợp khi hỏi về trải nghiệm đến nay. Been to đi với nơi đã từng đến.",
    "formulas": [
      "Have you ever + phân từ quá khứ …?",
      "been to + địa điểm"
    ],
    "context": "Bạn hỏi về trải nghiệm từng đến Nhật. Dùng been to cho một địa điểm đã từng ghé thăm, và đặt ever giữa chủ ngữ và been.",
    "pitfall": "Sau have dùng been. Gone to thường gợi người đó đã đi và vẫn đang ở đó hoặc đang trên đường."
  },
  {
    "n": 38,
    "title": "Hỏi đã nhận tin nhắn chưa",
    "rule": "Did mở câu hỏi về một sự việc đã qua. Get trong tình huống này có nghĩa là nhận.",
    "formulas": [
      "Did you + động từ nguyên mẫu …?",
      "get + thứ được gửi"
    ],
    "context": "Bạn hỏi tin nhắn của mình đã đến chưa. Get mang nghĩa “nhận được”. Vì câu đã mở bằng did, giữ get ở dạng nguyên mẫu.",
    "pitfall": "Got là quá khứ của get. Trong câu hỏi đã có did, chỉ get trở về dạng nguyên mẫu."
  },
  {
    "n": 39,
    "title": "Xin phép về sớm hôm nay",
    "rule": "Is it okay if giúp hỏi ý kiến một cách nhẹ nhàng. Sau if nêu người muốn làm việc đó.",
    "formulas": [
      "Is it okay if + người + hành động …?",
      "leave + thời điểm"
    ],
    "context": "Người xin về sớm là bạn. Sau if dùng I rồi đến leave. Hai ý thời gian đi theo thứ tự “sớm” rồi “hôm nay”.",
    "pitfall": "Trong ý “về sớm”, leave tự diễn đạt rời đi. “Sớm hôm nay” đặt theo thứ tự early today."
  },
  {
    "n": 40,
    "title": "Hỏi chuyện gì xảy ra với điện thoại",
    "rule": "What thay cho chính sự việc đã xảy ra nên đóng vai trò chủ ngữ. To nối với đối tượng bị ảnh hưởng.",
    "formulas": [
      "What happened to + người hoặc vật?",
      "What + động từ quá khứ + …?"
    ],
    "context": "Chiếc điện thoại gặp chuyện gì đó. What tự làm chủ ngữ của happened. Dùng to để nối sự việc với your phone.",
    "pitfall": "Trong câu hỏi trung tính này, dùng thẳng happened sau what. Thêm did sẽ làm sai cách hỏi đang luyện."
  },
  {
    "n": 41,
    "title": "Kể thói quen làm ca đêm trước kia",
    "rule": "Used to đi với động từ nguyên mẫu khi kể việc trước kia thường làm nhưng nay đã thay đổi.",
    "formulas": [
      "used to + động từ nguyên mẫu",
      "work + loại ca làm"
    ],
    "context": "Đây là ca đêm bạn từng làm trước kia. Sau used to dùng work. Công việc lặp lại nhiều lần nên có thể nói night shifts.",
    "pitfall": "Used to work kể thói quen cũ. Am used to working lại diễn đạt hiện đã quen làm việc đó."
  },
  {
    "n": 42,
    "title": "Nói đã quen dậy sớm",
    "rule": "Be used to diễn đạt sự quen thuộc hiện tại. To là giới từ nên hành động theo sau ở dạng -ing.",
    "formulas": [
      "be used to + danh từ",
      "be used to + động từ dạng -ing"
    ],
    "context": "Bạn đã quen với việc dậy sớm. Sau am used to, đổi get up thành getting up rồi thêm early để nói giờ giấc.",
    "pitfall": "Phân biệt I’m used to getting up với I used to get up. Chỉ cụm đầu diễn đạt “tôi đã quen”."
  },
  {
    "n": 43,
    "title": "Đề nghị thử thêm một lần",
    "rule": "Sau I think là ý kiến của bạn về việc cả nhóm nên làm. Try ở cuối cụm này là danh từ.",
    "formulas": [
      "I think + người + should + động từ",
      "give + it + another try"
    ],
    "context": "Bạn đề nghị cả nhóm thử lại. Hãy nghĩ đến give it another try. Another đứng trước try để nói “thêm một lần”.",
    "pitfall": "Đặt it giữa give và another try. Another đã có nghĩa “thêm một” nên không thêm a."
  },
  {
    "n": 44,
    "title": "Nói nhẹ rằng một ý chưa hay",
    "rule": "Người nói có thể đặt phủ định ở I don’t think rồi để nhận xét phía sau ở dạng khẳng định.",
    "formulas": [
      "I don’t think + nhận xét",
      "that’s + a/an + tính từ + danh từ"
    ],
    "context": "Bạn thấy ý kiến vừa rồi chưa hay. Đặt ý phủ định ở phần “tôi nghĩ”. Với “đó là một ý hay”, nhớ a trước good idea.",
    "pitfall": "Dễ thêm một not nữa sau that’s và đảo nghĩa. Idea là danh từ số ít nên cần a trước good."
  },
  {
    "n": 45,
    "title": "Hỏi liệu cả nhóm có kịp giờ",
    "rule": "Câu hỏi chính bắt đầu bằng do you think. Mệnh đề diễn đạt khả năng ở phía sau theo trật tự câu kể.",
    "formulas": [
      "Do you think + người + can + động từ …?",
      "on time = đúng giờ đã định"
    ],
    "context": "Bạn hỏi liệu cả nhóm có thể hoàn thành đúng giờ không. Sau “bạn nghĩ”, giữ we can theo thứ tự câu kể. “Đúng giờ” là on time.",
    "pitfall": "Sau do you think, dùng we can. Đảo thành can we sẽ tạo thêm một câu hỏi trực tiếp."
  },
  {
    "n": 46,
    "title": "Muốn đi dạo lúc này",
    "rule": "Feel like đi với hoạt động bạn đang có hứng làm. Nếu là động từ, chuyển sang dạng -ing.",
    "formulas": [
      "feel like + động từ dạng -ing",
      "take a walk → taking a walk"
    ],
    "context": "Điều bạn đang muốn làm là đi dạo. Dùng take a walk. Khi đặt sau feel like, đổi take thành taking.",
    "pitfall": "Giữ a trong take a walk. Sau feel like dùng taking thay cho to take."
  },
  {
    "n": 47,
    "title": "Tin rằng mọi việc sẽ ổn",
    "rule": "Sure đi với be để diễn đạt sự chắc chắn. Work out có thể mang nghĩa sự việc có kết quả ổn thỏa.",
    "formulas": [
      "be sure that + nhận định",
      "sự việc + will + work out"
    ],
    "context": "Bạn tin rằng mọi việc sẽ ổn thỏa. Everything là chủ ngữ của vế sau. Dùng work out để diễn đạt “diễn ra ổn thỏa”.",
    "pitfall": "Ở đây work out nói về kết quả của sự việc. Sau will giữ work ở dạng nguyên mẫu."
  },
  {
    "n": 48,
    "title": "Báo tin không thể xong hôm nay",
    "rule": "I’m afraid that mở lời báo tin không thuận lợi. Won’t be able to diễn đạt việc sẽ không thể làm.",
    "formulas": [
      "I’m afraid that + thông tin",
      "người + won’t be able to + việc cần làm"
    ],
    "context": "Bạn báo một tin đáng tiếc về tiến độ hôm nay. Dùng we cho cả nhóm. Ý “sẽ không thể” cần won’t be able to trước finish.",
    "pitfall": "Tránh won’t can. Sau won’t, dùng be able to rồi mới đến finish."
  },
  {
    "n": 49,
    "title": "Nêu ý kiến về điểm bắt đầu",
    "rule": "In my opinion mở lời nêu quan điểm. Start with giới thiệu thứ nên làm trước tiên.",
    "formulas": [
      "In my opinion, + nhận định",
      "start with + điểm bắt đầu"
    ],
    "context": "Bạn nêu ý kiến rằng nên bắt đầu từ những điều cơ bản. Với start, dùng with để giới thiệu điểm bắt đầu. “Những điều cơ bản” là the basics.",
    "pitfall": "The basics là “những điều cơ bản”. Basic đứng một mình thường là tính từ và chưa thể hiện đúng cụm này."
  },
  {
    "n": 50,
    "title": "Đồng tình với một đề xuất",
    "rule": "Agree with diễn đạt việc có cùng quan điểm với ai hoặc với một ý kiến.",
    "formulas": [
      "agree with + người hoặc ý kiến",
      "agree to + điều khoản hoặc đề nghị được chấp thuận"
    ],
    "context": "Bạn đồng ý với đề xuất của người nghe. Suggestion là điều bạn đồng ý, nên dùng agree with rồi thêm your suggestion.",
    "pitfall": "Trong câu này người nói bày tỏ sự đồng tình. Agree là động từ nên tránh viết I am agree."
  },
  {
    "n": 51,
    "title": "Hỏi bắt đầu học từ khi nào",
    "rule": "When hỏi về thời điểm bắt đầu. Did đánh dấu quá khứ nên start giữ dạng nguyên mẫu.",
    "formulas": [
      "When did + người + start …?",
      "start + hoạt động dạng -ing"
    ],
    "context": "Bạn muốn hỏi thời điểm người kia bắt đầu học. Did đã đánh dấu quá khứ nên dùng start. “Việc học tiếng Anh” có thể nói learning English.",
    "pitfall": "Không viết did you started. Learning ở đây là việc bắt đầu làm, còn start chịu tác động của did."
  },
  {
    "n": 52,
    "title": "Hỏi đi đến đó mất bao lâu",
    "rule": "How long hỏi thời lượng. Trong cấu trúc chỉ thời gian cần thiết, it làm chủ ngữ.",
    "formulas": [
      "How long does it take + to + hành động …?",
      "get there = đến đó"
    ],
    "context": "Bạn hỏi mất bao lâu để đến đó. Sau how long, câu hỏi với it cần does. “Đến đó” dùng get there, không thêm to trước there.",
    "pitfall": "Does đã mang dấu hiệu số ít nên dùng take. There chỉ đích đến và đi thẳng sau get."
  },
  {
    "n": 53,
    "title": "Nói một kỹ năng cần thời gian",
    "rule": "It takes time to diễn đạt thời gian cần để làm được việc gì. Build dùng được với kỹ năng hoặc sự tự tin.",
    "formulas": [
      "It takes + thời gian + to + động từ",
      "build + kỹ năng hoặc phẩm chất"
    ],
    "context": "Việc cần thời gian là xây dựng sự tự tin. Dùng build confidence cho ý này. Time ở đây chỉ thời gian nói chung nên không cần a.",
    "pitfall": "Time ở đây là thời gian nói chung. A time thường chỉ một dịp hoặc một thời điểm, khác ý đang luyện."
  },
  {
    "n": 54,
    "title": "Hỏi tần suất tập thể dục",
    "rule": "How often hỏi một hoạt động lặp lại thường xuyên thế nào. Exercise đóng vai trò động từ.",
    "formulas": [
      "How often do + I/you/we/they + động từ …?",
      "How often does + he/she + động từ …?"
    ],
    "context": "Bạn hỏi về tần suất tập thể dục. Mở bằng how often, rồi dùng do vì chủ ngữ là you. Exercise ở đây là động từ.",
    "pitfall": "How long hỏi mỗi buổi kéo dài bao lâu. Ở đây cần hỏi một tuần hoặc một tháng tập mấy lần."
  },
  {
    "n": 55,
    "title": "Hứa gọi ngay khi về nhà",
    "rule": "As soon as nêu mốc thời gian. Dù cả hai việc ở tương lai, vế thời gian thường dùng hiện tại đơn.",
    "formulas": [
      "As soon as + người + hiện tại đơn",
      "người + will + hành động tiếp theo"
    ],
    "context": "Bạn hứa gọi ngay khi về đến nhà. Dùng get home trong vế thời gian. Dành will cho lời hứa gọi điện ở vế sau.",
    "pitfall": "Giữ will ở phần hứa gọi. Trong phần nói về nhà dùng get home, tránh thêm to trước home."
  },
  {
    "n": 56,
    "title": "Việc đang xảy ra thì có việc xen vào",
    "rule": "Quá khứ tiếp diễn tạo bối cảnh. Quá khứ đơn kể sự việc ngắn xen vào bối cảnh ấy.",
    "formulas": [
      "While + người + was/were + động từ dạng -ing",
      "sự việc xen vào + động từ quá khứ đơn"
    ],
    "context": "Bạn đang lái xe thì điện thoại reo. Việc đang diễn ra dùng was driving. Tiếng chuông xen vào dùng rang, dạng quá khứ của ring.",
    "pitfall": "Drive đổi thành driving sau was. Tiếng chuông xen vào dùng rang, quá khứ của ring."
  },
  {
    "n": 57,
    "title": "Nhắc kiểm tra đèn trước khi đi",
    "rule": "Before nêu mốc xảy ra sau. Mệnh lệnh ở vế chính bắt đầu thẳng bằng việc cần làm.",
    "formulas": [
      "Before + người + hiện tại đơn",
      "động từ nguyên mẫu + đối tượng cần kiểm tra"
    ],
    "context": "Bạn nhắc người kia kiểm tra đèn trước khi đi. Nêu mốc you leave trước, sau dấu phẩy bắt đầu lời nhắc bằng check.",
    "pitfall": "Thứ tự các vế khác với thứ tự hành động. Việc phải làm trước là kiểm tra đèn rồi mới rời đi."
  },
  {
    "n": 58,
    "title": "Đón con sau khi tan làm",
    "rule": "After xác định mốc tương lai bằng hiện tại đơn. Will thuộc phần nói kế hoạch tiếp theo.",
    "formulas": [
      "After + người + hiện tại đơn",
      "will + pick up + người được đón"
    ],
    "context": "Bạn sẽ đón các con sau khi tan làm. Dùng finish work cho “tan làm”. Với “đón các con”, nghĩ đến cụm pick up.",
    "pitfall": "Finish work là tan làm. Nếu thay the kids bằng them, đổi vị trí thành pick them up."
  },
  {
    "n": 59,
    "title": "Đến lúc phải về nhà",
    "rule": "It’s time to báo đã đến lúc làm một việc. Head dùng như động từ chỉ việc đi về phía nào đó.",
    "formulas": [
      "It’s time to + động từ",
      "head home = đi về nhà"
    ],
    "context": "Đã đến lúc về nhà. Head có thể làm động từ mang nghĩa “đi về phía”. Ghép với home mà không thêm to ở giữa.",
    "pitfall": "Home chỉ đích đến và theo ngay sau head. Với một địa điểm có danh từ như the office, mới dùng head to the office."
  },
  {
    "n": 60,
    "title": "Bận chuẩn bị cho cuộc họp",
    "rule": "Busy đi với động từ dạng -ing để nói đang bận việc gì. Prepare for dùng khi chuẩn bị cho một sự kiện.",
    "formulas": [
      "be busy + hoạt động dạng -ing",
      "prepare for + sự kiện"
    ],
    "context": "Bạn đang bận chuẩn bị cho cuộc họp ngày mai. Sau busy dùng preparing for. Viết tomorrow’s với dấu nháy để bổ nghĩa cho meeting.",
    "pitfall": "Viết tomorrow’s meeting với dấu nháy trước s. Đây là cuộc họp của ngày mai."
  },
  {
    "n": 61,
    "title": "Nêu lý do bằng một danh từ",
    "rule": "Because of dẫn vào một sự vật hoặc hiện tượng làm nguyên nhân. Because dẫn vào một mệnh đề.",
    "formulas": [
      "because of + cụm danh từ",
      "because + chủ ngữ + động từ"
    ],
    "context": "Lý do ở đây là danh từ “cơn mưa”, nên dùng because of. Quyết định đã có trong quá khứ, vì vậy dùng decided ở vế sau.",
    "pitfall": "The rain là cụm danh từ nên dùng because of. Nếu dùng it was raining thì bỏ of."
  },
  {
    "n": 62,
    "title": "Nối nguyên nhân với kết quả",
    "rule": "That’s why đứng sau sự việc đã nêu và giới thiệu hệ quả. Hai vế có thể ở hai thời khác nhau.",
    "formulas": [
      "nguyên nhân. That’s why + kết quả",
      "kết quả + because + nguyên nhân"
    ],
    "context": "Bạn lỡ xe buýt trước, bây giờ bạn đến muộn. Dùng missed để kể nguyên nhân rồi mở câu tiếp theo bằng cụm mang nghĩa “đó là lý do”.",
    "pitfall": "Việc lỡ xe đã qua nên dùng missed. Tình trạng muộn đang xảy ra nên dùng am ở vế kết quả."
  },
  {
    "n": 63,
    "title": "Đề nghị người kia báo khi cần",
    "rule": "If nêu điều kiện. Vế chính là lời đề nghị ở dạng mệnh lệnh nhẹ nhàng với just.",
    "formulas": [
      "If + người + điều kiện",
      "let + người + động từ nguyên mẫu"
    ],
    "context": "Nếu người kia cần giúp, bạn muốn họ báo cho mình. Dùng need help ở vế điều kiện. Với “báo tôi biết”, nghĩ đến let me know.",
    "pitfall": "Trong let me know, đặt me giữa let và know. Sau me dùng know trực tiếp, tránh thêm to."
  },
  {
    "n": 64,
    "title": "Nêu mục đích luyện tập",
    "rule": "In order to dẫn vào mục đích của chính người làm việc ở vế chính. Sau to dùng động từ nguyên mẫu.",
    "formulas": [
      "In order to + mục tiêu",
      "người + hoạt động + tần suất"
    ],
    "context": "Mục tiêu là cải thiện tiếng Anh, còn việc làm hằng ngày là luyện tập. Dùng improve ở phần mục đích, rồi thêm every day ở cuối phần nói về thói quen.",
    "pitfall": "Every day viết hai từ khi mang nghĩa “mỗi ngày”. Everyday viết liền là tính từ, như everyday English."
  },
  {
    "n": 65,
    "title": "Nói chậm để người nghe theo kịp",
    "rule": "So that nối mục đích có chủ ngữ riêng. Người nói thực hiện hành động đầu, người nghe hưởng kết quả.",
    "formulas": [
      "người nói + hành động + so that",
      "người nghe + can + động từ"
    ],
    "context": "Bạn sẽ nói chậm để người nghe theo kịp. Slowly bổ nghĩa cho speak. Ở vế mục đích, follow có thể mang nghĩa “theo kịp lời nói”.",
    "pitfall": "Sau so that cần you trước can. Slowly là trạng từ diễn tả cách nói."
  },
  {
    "n": 66,
    "title": "Cảnh báo sẽ lỡ tàu nếu không nhanh",
    "rule": "Unless mang nghĩa “trừ khi”. Dùng động từ khẳng định sau unless cho điều kiện cần thực hiện.",
    "formulas": [
      "Unless + người + hiện tại đơn",
      "người + will + hậu quả"
    ],
    "context": "Điều kiện là người nghe phải nhanh lên để kịp tàu. Unless đã có nghĩa “nếu không”, nên dùng hurry ở dạng khẳng định. “Lỡ tàu” là miss the train.",
    "pitfall": "Unless you hurry đã chứa ý “nếu bạn không nhanh”. Thêm don’t trước hurry sẽ đảo điều kiện."
  },
  {
    "n": 67,
    "title": "Quyết tâm dù có khó",
    "rule": "Even if giới thiệu một khả năng mà dù xảy ra cũng không làm người nói đổi quyết định.",
    "formulas": [
      "Even if + điều có thể xảy ra",
      "người + won’t + hành động định tránh"
    ],
    "context": "Bạn vẫn quyết tâm dù việc đó khó. Sau even if, dùng it’s difficult. “Bỏ cuộc” cần cả động từ give và từ up.",
    "pitfall": "Give up phải có up mới diễn đạt “bỏ cuộc”. Phủ định đặt ở won’t để khẳng định quyết tâm."
  },
  {
    "n": 68,
    "title": "Tiếp tục với điều kiện người kia đồng ý",
    "rule": "As long as giới thiệu điều kiện đủ để làm tiếp. Okay with diễn tả cảm thấy ổn với việc nào đó.",
    "formulas": [
      "As long as + điều kiện",
      "be okay with + việc được đề cập"
    ],
    "context": "Bạn cần biết người kia thấy việc đó ổn thì mới tiếp tục. “Thấy ổn với việc đó” dùng okay with it. Ở vế sau, proceed nghĩa là tiếp tục.",
    "pitfall": "With it cho biết người kia đồng ý với việc nào. Chỉ nói you’re okay dễ được hiểu là hỏi sức khỏe."
  },
  {
    "n": 69,
    "title": "Hoàn thành việc dù đã mệt",
    "rule": "Although nối hai sự việc trái với điều người nghe có thể dự đoán. Cả hai đều đã xảy ra.",
    "formulas": [
      "Although + tình trạng, + kết quả",
      "tình trạng + but + kết quả"
    ],
    "context": "Bạn đã mệt nhưng vẫn hoàn thành việc. Dùng was tired để tả trạng thái và finished để kể kết quả. Although ở đầu đã nối hai ý.",
    "pitfall": "Đã mở đầu bằng although thì nối thẳng sang I finished. Thêm but ở giữa sẽ trùng từ nối."
  },
  {
    "n": 70,
    "title": "Nhắc lưu để tránh mất dữ liệu",
    "rule": "Otherwise mở ra hậu quả nếu bỏ qua lời nhắc. Might diễn đạt khả năng xảy ra.",
    "formulas": [
      "lời nhắc. Otherwise, + hậu quả",
      "might + động từ nguyên mẫu"
    ],
    "context": "Bạn nhắc lưu công việc ngay, rồi nói điều có thể xảy ra. Dùng otherwise để mở lời cảnh báo. Dùng it ở cuối để nhắc lại phần việc bạn có thể mất.",
    "pitfall": "It thay cho phần công việc chưa lưu. Lose là động từ “đánh mất”, còn loose là tính từ “lỏng”."
  },
  {
    "n": 71,
    "title": "Cảm ơn vì ai đó đã giúp mình",
    "rule": "For dẫn vào lý do cảm ơn. Khi lý do là một hành động, đổi động từ sang dạng -ing.",
    "formulas": [
      "thank + người + for + danh từ",
      "for + động từ dạng -ing · help + người + out"
    ],
    "context": "Bạn cảm ơn người kia vì đã giúp mình một tay. Dùng help … out, đặt me vào giữa. Sau for, đổi help sang dạng -ing.",
    "pitfall": "Giữ me giữa help và out kể cả khi đổi help thành helping. Help out me sai vị trí của đại từ."
  },
  {
    "n": 72,
    "title": "Xin lỗi vì đã để ai chờ",
    "rule": "For dẫn vào việc mình làm. Keep someone waiting diễn đạt việc khiến người kia phải chờ một lúc.",
    "formulas": [
      "be sorry for + hành động dạng -ing",
      "keep + người phải chờ + waiting"
    ],
    "context": "Bạn xin lỗi vì đã khiến người kia phải chờ. Trong keep … waiting, đặt you vào giữa. Sau for, đổi keep thành keeping.",
    "pitfall": "Hai từ đuôi -ing có lý do khác nhau. Keeping theo sau for, còn waiting tả việc người kia phải làm."
  },
  {
    "n": 73,
    "title": "Nhờ chỉ cách sử dụng ứng dụng",
    "rule": "Show có thể đi cùng người được hướng dẫn và cách làm. How to dẫn vào thao tác cần học.",
    "formulas": [
      "show + người + how to + động từ",
      "use + công cụ hoặc ứng dụng"
    ],
    "context": "Bạn nhờ ai đó chỉ cách dùng ứng dụng này. Sau show, đặt me để nói người được chỉ. “Cách dùng” là how to use.",
    "pitfall": "Sau show me, dùng how to use. Thêm do I vào giữa sẽ biến cụm chỉ cách thành câu hỏi riêng."
  },
  {
    "n": 74,
    "title": "Nói chưa biết cách sửa một lỗi",
    "rule": "Have no idea có thể nối với how to khi người nói chưa biết cách làm một việc.",
    "formulas": [
      "have no idea + how to + hành động",
      "fix + lỗi hoặc vấn đề"
    ],
    "context": "Bạn chưa biết cách sửa lỗi này. Với “cách khắc phục”, dùng how to fix. “Vấn đề này” có thể nói this issue.",
    "pitfall": "This issue là vấn đề cụ thể đang nói tới. Dùng this với issue số ít, tránh these issue."
  },
  {
    "n": 75,
    "title": "Khuyến khích cứ hỏi khi cần",
    "rule": "Don’t hesitate to mở một lời động viên lịch sự. If dẫn vào tình huống cần giúp.",
    "formulas": [
      "Don’t hesitate to + hành động",
      "if + người + điều kiện"
    ],
    "context": "Bạn muốn người kia cứ hỏi khi cần giúp. To ask diễn đạt hành động họ đừng ngần ngại làm. Sau if, nói rõ ai cần giúp bằng you.",
    "pitfall": "Trong ý “cần giúp”, help là danh từ không đếm được nên dùng need help. Giữ to trước ask."
  },
  {
    "n": 76,
    "title": "Nói mình phụ trách mảng nào",
    "rule": "In charge of chỉ trách nhiệm đối với một công việc. Chủ ngữ cần động từ be trước cụm này.",
    "formulas": [
      "be in charge of + lĩnh vực",
      "be in charge of + hoạt động dạng -ing"
    ],
    "context": "Bạn phụ trách mảng hỗ trợ khách hàng. Tên mảng công việc là customer support. Đặt cụm này sau giới từ of.",
    "pitfall": "Customer support là tên lĩnh vực. Customer đứng trước support ở dạng số ít khi bổ nghĩa."
  },
  {
    "n": 77,
    "title": "Một điều khiến mình nhớ đến tuổi thơ",
    "rule": "Remind someone of something có hai đối tượng. Một người được gợi nhớ và một điều hiện về trong trí nhớ.",
    "formulas": [
      "remind + người + of + kỷ niệm",
      "remind + người + to + việc cần nhớ làm"
    ],
    "context": "Điều đó gợi bạn nhớ đến tuổi thơ. Đặt người được gợi nhớ là me ngay sau reminds. Dùng of để dẫn vào my childhood.",
    "pitfall": "Giữ me trước of. Of my childhood nói về một kỷ niệm, còn to làm thay đổi loại thông tin theo sau."
  },
  {
    "n": 78,
    "title": "Nói không cần vội",
    "rule": "There is no need to diễn đạt một việc chưa cần thiết. Rush là hành động được nói tới.",
    "formulas": [
      "There is no need + to + hành động",
      "There is no need for + danh từ"
    ],
    "context": "Bạn muốn nói không cần phải vội. Rush là động từ “vội”. Trong câu này, need là danh từ số ít nên đi với is.",
    "pitfall": "Need ở đây là danh từ số ít nên đi với is. Rush là động từ trong câu này nên chọn to."
  },
  {
    "n": 79,
    "title": "Hỏi khéo xem ai có rảnh",
    "rule": "I’m wondering if làm lời hỏi mềm hơn. Sau if giữ thứ tự chủ ngữ rồi đến động từ.",
    "formulas": [
      "I’m wondering if + người + động từ",
      "have a moment = có chút thời gian"
    ],
    "context": "Bạn hỏi khéo xem người kia có chút thời gian không. Sau if dùng thứ tự you have. “Một chút thời gian” có thể nói a moment.",
    "pitfall": "Dùng you have sau if. Do you have phù hợp khi hỏi trực tiếp và đứng thành câu riêng."
  },
  {
    "n": 80,
    "title": "Xác nhận cuộc họp vẫn diễn ra",
    "rule": "As far as I know giới hạn thông tin theo những gì mình biết. Be still on nói kế hoạch vẫn có hiệu lực.",
    "formulas": [
      "As far as I know, + thông tin",
      "sự kiện + is still on"
    ],
    "context": "Theo thông tin bạn biết, cuộc họp vẫn diễn ra như dự kiến. Dùng still on cho “vẫn diễn ra”. Vì meeting là số ít, đặt is trước still.",
    "pitfall": "Still đứng giữa is và on. Ở đây on nghĩa là sự kiện vẫn diễn ra theo kế hoạch."
  }
]);
})(window);
