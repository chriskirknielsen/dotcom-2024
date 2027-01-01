const stravaActivities = [
	{
		date: '2027-01-01T08:56:00Z',
		distance: 8080,
		duration: 3436,
		dogs: 13,
	},
	{
		date: '2026-12-20T08:19:00Z',
		distance: 8760,
		duration: 3840,
	},
	{
		date: '2026-11-29T08:02:00Z',
		distance: 7530,
		duration: 3063,
	},
	{
		date: '2026-11-11T08:12:00Z',
		distance: 7410,
		duration: 3099,
	},
	{
		location: 'Lyon, France',
		date: '2026-10-15T10:00:00Z',
		distance: 10800,
		duration: 4917,
	},
	{
		date: '2026-10-04T07:54:00Z',
		distance: 8790,
		duration: 3619,
	},
	{
		date: '2026-09-27T08:09:00Z',
		distance: 11800,
		duration: 5007,
	},
	{
		date: '2026-09-06T08:01:00Z',
		distance: 8490,
		duration: 3710,
	},
	{
		date: '2026-08-24T07:44:00Z',
		distance: 7740,
		duration: 3376,
	},
	{
		date: '2026-08-09T08:08:00Z',
		distance: 5660,
		duration: 2570,
	},
	{
		date: '2026-05-31T07:44:29Z',
		distance: 11684.7,
		duration: 4768,
	},
	{
		date: '2026-05-03T06:48:04Z',
		distance: 21536.3,
		duration: 8679,
	},
	{
		date: '2026-04-26T08:00:19Z',
		distance: 16109.3,
		duration: 6378,
	},
	{
		date: '2026-04-19T08:03:07Z',
		distance: 11695.9,
		duration: 4661,
	},
	{
		date: '2026-04-12T07:56:23Z',
		distance: 15760.8,
		duration: 6306,
	},
	{
		date: '2026-04-05T08:09:40Z',
		distance: 13142.1,
		duration: 5615,
	},
	{
		date: '2026-03-29T07:55:14Z',
		distance: 11998.6,
		duration: 4854,
	},
	{
		date: '2026-03-22T08:04:36Z',
		distance: 11998,
		duration: 4920,
	},
	{
		date: '2026-03-15T09:23:33Z',
		distance: 14831.5,
		duration: 6400,
	},
	{
		date: '2026-03-08T09:05:40Z',
		distance: 11571.4,
		duration: 4910,
	},
	{
		date: '2026-03-01T08:59:11Z',
		distance: 11616.1,
		duration: 4961,
	},
	{
		date: '2026-02-16T16:23:44Z',
		distance: 7528.5,
		duration: 3312,
	},
	{
		date: '2026-01-04T08:30:28Z',
		distance: 11656.2,
		duration: 5096,
	},
	{
		date: '2025-12-07T08:25:11Z',
		distance: 8480.1,
		duration: 3982,
	},
	{
		date: '2025-11-16T07:56:45Z',
		distance: 7970.4,
		duration: 3436,
	},
	{
		date: '2025-11-02T07:42:57Z',
		distance: 8498,
		duration: 3954,
	},
	{
		date: '2025-10-05T08:43:06Z',
		distance: 8424.7,
		duration: 3732,
	},
	{
		date: '2025-09-28T07:49:23Z',
		distance: 7748.8,
		duration: 3531,
	},
	{
		date: '2025-09-14T07:43:19Z',
		distance: 8428.7,
		duration: 4111,
	},
	{
		date: '2025-08-31T07:35:42Z',
		distance: 7762,
		duration: 3502,
	},
	{
		date: '2025-08-03T07:51:03Z',
		distance: 8347.7,
		duration: 3839,
	},
	{
		date: '2025-06-11T07:52:13Z',
		distance: 8428.2,
		duration: 3721,
	},
	{
		date: '2025-06-01T08:03:54Z',
		distance: 8397.9,
		duration: 3446,
	},
	{
		date: '2025-05-23T07:34:33Z',
		distance: 8373,
		duration: 3695,
	},
	{
		date: '2025-05-04T07:00:05Z',
		distance: 21433.7,
		duration: 8895,
	},
	{
		date: '2025-04-27T07:50:25Z',
		distance: 12025.7,
		duration: 5149,
	},
	{
		date: '2025-04-20T07:33:24Z',
		distance: 20128.6,
		duration: 9944,
	},
	{
		date: '2025-04-16T07:13:36Z',
		distance: 8321.8,
		duration: 3844,
	},
	{
		date: '2025-04-13T08:08:17Z',
		distance: 14925.3,
		duration: 7031,
	},
	{
		date: '2025-04-11T07:39:19Z',
		distance: 7288.8,
		duration: 3393,
	},
	{
		date: '2025-04-09T07:51:47Z',
		distance: 6165.7,
		duration: 2997,
	},
	{
		date: '2025-04-02T07:35:30Z',
		distance: 8493.9,
		duration: 3533,
	},
	{
		date: '2025-03-23T08:25:00Z',
		distance: 12763.3,
		duration: 5230,
	},
	{
		date: '2025-03-21T07:53:48Z',
		distance: 8412.9,
		duration: 3489,
	},
	{
		date: '2025-03-19T07:48:00Z',
		distance: 8381.5,
		duration: 3620,
	},
	{
		date: '2025-03-07T07:40:03Z',
		distance: 8426.7,
		duration: 3453,
	},
	{
		date: '2025-02-23T07:34:36Z',
		distance: 7440.2,
		duration: 5265,
	},
	{
		date: '2025-01-01T08:25:39Z',
		distance: 11982.3,
		duration: 4683,
	},
	{
		date: '2024-12-27T07:52:51Z',
		distance: 10617,
		duration: 4165,
	},
	{
		date: '2024-12-22T08:12:19Z',
		distance: 7562.4,
		duration: 2985,
	},
	{
		date: '2024-12-08T13:09:06Z',
		distance: 7494.8,
		duration: 2947,
	},
	{
		date: '2024-11-29T12:50:32Z',
		distance: 7240,
		duration: 2931,
	},
	{
		date: '2024-11-17T13:14:34Z',
		distance: 7888.1,
		duration: 2856,
	},
	{
		date: '2024-10-30T11:47:21Z',
		distance: 7154.3,
		duration: 2737,
	},
	{
		date: '2024-10-23T11:43:14Z',
		distance: 7795.3,
		duration: 3078,
	},
	{
		date: '2024-10-20T11:38:43Z',
		distance: 11017.5,
		duration: 4430,
	},
	{
		date: '2024-10-13T11:45:25Z',
		distance: 11045,
		duration: 4785,
	},
	{
		date: '2024-10-06T11:44:16Z',
		distance: 11918.3,
		duration: 6125,
	},
	{
		date: '2024-09-18T11:44:25Z',
		distance: 7917.1,
		duration: 3045,
	},
	{
		date: '2024-09-13T11:29:01Z',
		distance: 7750.1,
		duration: 3133,
	},
	{
		date: '2024-09-08T11:53:35Z',
		distance: 11083.9,
		duration: 4357,
	},
	{
		date: '2024-09-06T11:28:08Z',
		distance: 8539.2,
		duration: 3623,
	},
	{
		date: '2024-09-04T11:41:40Z',
		distance: 8168.4,
		duration: 3275,
	},
	{
		date: '2024-08-30T11:26:46Z',
		distance: 9269.8,
		duration: 3982,
	},
	{
		date: '2024-08-28T11:28:03Z',
		distance: 8077.8,
		duration: 3273,
	},
	{
		date: '2024-08-25T11:51:52Z',
		distance: 11467.8,
		duration: 4880,
	},
	{
		date: '2024-08-14T11:49:49Z',
		distance: 7161.8,
		duration: 2768,
	},
	{
		date: '2024-08-11T11:49:11Z',
		distance: 11131.2,
		duration: 4549,
	},
	{
		date: '2024-08-09T11:37:01Z',
		distance: 7062.1,
		duration: 2917,
	},
	{
		date: '2024-08-04T11:37:06Z',
		distance: 12002.8,
		duration: 5621,
	},
	{
		date: '2024-05-29T11:34:41Z',
		distance: 6443.7,
		duration: 2767,
	},
	{
		date: '2024-05-26T11:55:23Z',
		distance: 6435.7,
		duration: 2925,
	},
	{
		date: '2024-05-05T10:31:13Z',
		distance: 22087.3,
		duration: 9466,
	},
	{
		date: '2024-05-01T11:44:13Z',
		distance: 6377.6,
		duration: 2617,
	},
	{
		date: '2024-04-26T11:49:51Z',
		distance: 6388.8,
		duration: 2601,
	},
	{
		date: '2024-04-24T11:42:42Z',
		distance: 6513.2,
		duration: 2746,
	},
	{
		date: '2024-04-21T11:47:09Z',
		distance: 17020.2,
		duration: 7725,
	},
	{
		date: '2024-04-07T11:54:49Z',
		distance: 9778.6,
		duration: 4469,
	},
	{
		date: '2024-03-29T11:52:38Z',
		distance: 6486.9,
		duration: 2780,
	},
	{
		date: '2024-03-27T11:51:21Z',
		distance: 6221.5,
		duration: 2669,
	},
	{
		date: '2024-03-22T11:35:37Z',
		distance: 6525.3,
		duration: 2854,
	},
	{
		date: '2024-03-10T12:52:12Z',
		distance: 20627.2,
		duration: 8747,
	},
	{
		date: '2024-03-01T12:54:18Z',
		distance: 6462.1,
		duration: 2718,
	},
	{
		date: '2024-02-21T12:50:30Z',
		distance: 5886.3,
		duration: 2544,
	},
	{
		date: '2024-02-11T13:00:58Z',
		distance: 13729.8,
		duration: 5827,
	},
	{
		date: '2024-02-07T12:49:31Z',
		distance: 6486.6,
		duration: 2778,
	},
	{
		date: '2024-01-26T12:38:05Z',
		distance: 4178.9,
		duration: 1710,
	},
	{
		date: '2023-12-31T13:54:57Z',
		distance: 6162,
		duration: 2620,
	},
	{
		date: '2023-12-20T13:08:53Z',
		distance: 6311.3,
		duration: 2732,
	},
	{
		date: '2023-12-03T13:09:48Z',
		distance: 21710,
		duration: 8812,
	},
	{
		date: '2023-11-26T13:00:17Z',
		distance: 5269.3,
		duration: 2122,
	},
	{
		date: '2023-11-19T12:50:25Z',
		distance: 18851.4,
		duration: 8215,
	},
	{
		date: '2023-11-17T12:58:37Z',
		distance: 6164.6,
		duration: 2630,
	},
	{
		date: '2023-11-15T13:08:44Z',
		distance: 6993.4,
		duration: 3227,
	},
	{
		date: '2023-11-12T14:26:01Z',
		distance: 4632,
		duration: 1961,
	},
	{
		date: '2023-11-08T12:48:59Z',
		distance: 6996.7,
		duration: 2652,
	},
	{
		date: '2023-11-05T13:22:19Z',
		distance: 16470.6,
		duration: 6670,
	},
	{
		date: '2023-11-03T11:49:15Z',
		distance: 6410,
		duration: 2578,
	},
	{
		date: '2023-10-25T11:48:33Z',
		distance: 6387.1,
		duration: 2724,
	},
	{
		date: '2023-10-23T11:48:30Z',
		distance: 6436,
		duration: 2653,
	},
	{
		date: '2023-10-20T11:41:07Z',
		distance: 6475.1,
		duration: 2768,
	},
	{
		date: '2023-10-13T11:46:39Z',
		distance: 6351.2,
		duration: 2670,
	},
	{
		date: '2023-10-11T11:50:26Z',
		distance: 6976.9,
		duration: 2852,
	},
	{
		date: '2023-10-08T12:35:59Z',
		distance: 6296.9,
		duration: 2621,
	},
	{
		date: '2023-10-01T11:42:56Z',
		distance: 5588.3,
		duration: 2530,
	},
	{
		date: '2023-09-27T11:50:22Z',
		distance: 4621.3,
		duration: 1821,
	},
	{
		date: '2023-09-22T11:31:02Z',
		distance: 5525.7,
		duration: 2270,
	},
	{
		date: '2023-09-16T11:31:13Z',
		distance: 14242.7,
		duration: 5074,
	},
	{
		date: '2023-09-08T11:42:22Z',
		distance: 6371.2,
		duration: 2711,
	},
	{
		date: '2023-09-06T11:54:30Z',
		distance: 7161.7,
		duration: 2937,
	},
	{
		date: '2023-09-03T11:10:48Z',
		distance: 13334.5,
		duration: 5864,
	},
	{
		date: '2023-08-27T11:57:18Z',
		distance: 14989.5,
		duration: 6327,
	},
	{
		date: '2023-08-23T11:32:58Z',
		distance: 6598.8,
		duration: 2711,
	},
	{
		location: 'Lyon, France',
		date: '2023-08-10T05:42:23Z',
		distance: 11463.7,
		duration: 4920,
	},
	{
		location: 'Lyon, France',
		date: '2023-08-08T06:14:01Z',
		distance: 3576.7,
		duration: 1434,
	},
	{
		date: '2023-07-31T11:19:14Z',
		distance: 5541.4,
		duration: 2446,
	},
	{
		date: '2023-07-23T11:45:42Z',
		distance: 13789.6,
		duration: 5818,
	},
	{
		date: '2023-07-21T11:55:41Z',
		distance: 6318.6,
		duration: 2666,
	},
	{
		date: '2023-07-19T11:31:54Z',
		distance: 5667.9,
		duration: 2359,
	},
	{
		date: '2023-07-14T11:31:04Z',
		distance: 5699.3,
		duration: 2346,
	},
	{
		date: '2023-07-09T11:54:56Z',
		distance: 14105.6,
		duration: 5723,
	},
	{
		date: '2023-07-05T11:59:57Z',
		distance: 5521,
		duration: 2244,
	},
	{
		date: '2023-06-30T12:07:44Z',
		distance: 5569.3,
		duration: 2204,
	},
	{
		date: '2023-06-27T11:50:08Z',
		distance: 6185.8,
		duration: 2483,
	},
	{
		date: '2023-06-21T12:06:21Z',
		distance: 5462.6,
		duration: 2173,
	},
	{
		date: '2023-06-16T11:59:19Z',
		distance: 6166.2,
		duration: 2504,
	},
	{
		date: '2023-06-14T11:52:44Z',
		distance: 6180.4,
		duration: 2547,
	},
	{
		date: '2023-06-11T11:49:19Z',
		distance: 5560.6,
		duration: 2370,
	},
	{
		date: '2023-06-04T12:14:07Z',
		distance: 13551.2,
		duration: 5672,
	},
	{
		date: '2023-06-02T11:44:04Z',
		distance: 5444.6,
		duration: 2278,
	},
	{
		date: '2023-05-31T11:37:16Z',
		distance: 5383.2,
		duration: 2410,
	},
	{
		date: '2023-05-28T11:49:22Z',
		distance: 13285.5,
		duration: 5715,
	},
	{
		date: '2023-05-26T11:36:39Z',
		distance: 5736.7,
		duration: 2410,
	},
	{
		date: '2023-05-24T11:57:15Z',
		distance: 4590.8,
		duration: 1902,
	},
	{
		date: '2023-05-21T11:52:25Z',
		distance: 12624.3,
		duration: 5107,
	},
	{
		date: '2023-05-19T11:11:32Z',
		distance: 6314.2,
		duration: 2702,
	},
	{
		date: '2023-05-14T12:50:23Z',
		distance: 7029.5,
		duration: 2866,
	},
	{
		date: '2023-05-06T11:15:17Z',
		distance: 10994.4,
		duration: 4400,
	},
	{
		date: '2023-05-02T11:50:06Z',
		distance: 5244.6,
		duration: 2189,
	},
	{
		date: '2023-04-30T11:57:10Z',
		distance: 11266.6,
		duration: 4685,
	},
	{
		date: '2023-04-28T11:44:16Z',
		distance: 5428.5,
		duration: 2328,
	},
	{
		date: '2023-04-25T12:08:37Z',
		distance: 5860,
		duration: 2525,
	},
	{
		date: '2023-04-21T11:55:14Z',
		distance: 5268.7,
		duration: 2289,
	},
	{
		date: '2023-04-19T12:05:10Z',
		distance: 5340.6,
		duration: 2233,
	},
	{
		date: '2023-04-16T12:09:36Z',
		distance: 8910,
		duration: 3621,
	},
	{
		date: '2023-04-14T11:31:38Z',
		distance: 5936.7,
		duration: 2499,
	},
	{
		date: '2023-04-11T11:59:55Z',
		distance: 5677,
		duration: 2262,
	},
	{
		date: '2023-04-09T12:13:31Z',
		distance: 8114.4,
		duration: 3526,
	},
	{
		date: '2023-04-07T12:11:06Z',
		distance: 5248.7,
		duration: 2127,
	},
	{
		date: '2023-04-04T11:40:02Z',
		distance: 5529.5,
		duration: 2223,
	},
	{
		date: '2023-04-02T12:44:57Z',
		distance: 8263.6,
		duration: 3406,
	},
	{
		date: '2023-03-28T12:07:27Z',
		distance: 6408.9,
		duration: 2692,
	},
	{
		date: '2023-03-26T12:44:03Z',
		distance: 7335.3,
		duration: 2971,
	},
	{
		date: '2023-03-21T11:54:48Z',
		distance: 6297.8,
		duration: 2638,
	},
	{
		date: '2023-03-14T11:57:21Z',
		distance: 5764.7,
		duration: 2402,
	},
	{
		date: '2023-03-07T12:58:38Z',
		distance: 4294.3,
		duration: 1732,
	},
	{
		date: '2023-03-05T13:45:57Z',
		distance: 7075.2,
		duration: 2884,
	},
	{
		date: '2023-03-01T12:27:15Z',
		distance: 4866.8,
		duration: 1898,
	},
	{
		date: '2023-02-26T13:40:24Z',
		distance: 7076.8,
		duration: 2774,
	},
	{
		date: '2023-02-24T13:01:34Z',
		distance: 5889.4,
		duration: 2407,
	},
	{
		date: '2023-02-21T12:50:32Z',
		distance: 5385.2,
		duration: 2065,
	},
	{
		date: '2023-02-19T15:07:32Z',
		distance: 4746,
		duration: 1893,
	},
	{
		date: '2023-02-17T13:27:59Z',
		distance: 4955.8,
		duration: 1996,
	},
	{
		date: '2023-02-14T12:59:09Z',
		distance: 5224.6,
		duration: 2057,
	},
	{
		date: '2023-02-12T13:14:00Z',
		distance: 6174.2,
		duration: 2464,
	},
	{
		date: '2023-02-07T12:54:41Z',
		distance: 5398.6,
		duration: 2033,
	},
	{
		date: '2023-02-05T13:42:47Z',
		distance: 5796.4,
		duration: 2242,
	},
	{
		date: '2023-02-03T13:15:49Z',
		distance: 4612,
		duration: 1795,
	},
	{
		date: '2023-01-27T13:20:36Z',
		distance: 4920.8,
		duration: 1903,
	},
	{
		date: '2023-01-24T12:55:56Z',
		distance: 5385.4,
		duration: 2187,
	},
	{
		date: '2023-01-20T13:22:53Z',
		distance: 5127.8,
		duration: 1995,
	},
	{
		date: '2023-01-17T13:26:26Z',
		distance: 4465.2,
		duration: 1766,
	},
	{
		date: '2023-01-13T13:29:48Z',
		distance: 4447.9,
		duration: 1801,
	},
	{
		date: '2023-01-10T13:31:48Z',
		distance: 4247.7,
		duration: 1666,
	},
	{
		date: '2023-01-08T14:00:05Z',
		distance: 5040.9,
		duration: 2042,
	},
	{
		date: '2023-01-06T14:08:57Z',
		distance: 5030.4,
		duration: 2039,
	},
	{
		date: '2023-01-02T14:07:34Z',
		distance: 4712.3,
		duration: 1833,
	},
	{
		date: '2022-12-30T13:37:24Z',
		distance: 3120,
		duration: 1385,
	},
	{
		date: '2022-11-29T13:21:55Z',
		distance: 4310.8,
		duration: 1590,
	},
	{
		date: '2022-11-22T13:12:21Z',
		distance: 5160,
		duration: 2096,
	},
	{
		date: '2022-11-18T13:18:14Z',
		distance: 5106.8,
		duration: 1934,
	},
	{
		date: '2022-11-16T13:27:58Z',
		distance: 5038.4,
		duration: 1812,
	},
	{
		date: '2022-11-13T14:00:42Z',
		distance: 5148.2,
		duration: 2020,
	},
	{
		date: '2022-11-08T13:09:28Z',
		distance: 4703.8,
		duration: 1868,
	},
	{
		date: '2022-11-06T13:20:25Z',
		distance: 5025.1,
		duration: 2107,
	},
	{
		date: '2022-11-04T12:25:20Z',
		distance: 4607.8,
		duration: 1778,
	},
	{
		date: '2022-11-01T12:17:47Z',
		distance: 4658.7,
		duration: 1809,
	},
	{
		date: '2022-10-30T12:35:37Z',
		distance: 4646.5,
		duration: 1891,
	},
	{
		date: '2022-10-28T12:28:19Z',
		distance: 4259.4,
		duration: 1714,
	},
	{
		date: '2022-10-25T12:27:10Z',
		distance: 3999.2,
		duration: 1588,
	},
	{
		date: '2022-10-23T12:36:25Z',
		distance: 4070.1,
		duration: 1541,
	},
	{
		date: '2022-10-21T12:25:09Z',
		distance: 3634.1,
		duration: 1379,
	},
	{
		date: '2022-10-16T12:42:22Z',
		distance: 3560.2,
		duration: 1354,
	},
	{
		date: '2022-10-14T12:27:11Z',
		distance: 3677.7,
		duration: 1460,
	},
	{
		date: '2022-10-11T12:18:52Z',
		distance: 3124.2,
		duration: 1197,
	},
	{
		date: '2022-10-09T12:37:44Z',
		distance: 3345.8,
		duration: 1321,
	},
	{
		date: '2022-10-07T12:06:36Z',
		distance: 3129.1,
		duration: 1222,
	},
	{
		date: '2022-10-04T12:18:53Z',
		distance: 2669.9,
		duration: 1028,
	},
	{
		date: '2022-10-02T12:30:37Z',
		distance: 2923.9,
		duration: 1305,
	},
	{
		date: '2022-09-30T12:19:34Z',
		distance: 2637.7,
		duration: 1028,
	},
	{
		date: '2022-09-27T12:10:21Z',
		distance: 2890,
		duration: 1008,
	},
];
const stravaTallies = { distance: 0, duration: 0 };
for (const activity of stravaActivities) {
	activity.year = parseFloat(activity.date.split('-').shift());
	stravaTallies.distance += activity.distance;
	stravaTallies.duration += activity.duration;
}

export const strava = {
	count: stravaActivities.length,
	distance: stravaTallies.distance,
	duration: stravaTallies.duration,
	activities: stravaActivities,
};
